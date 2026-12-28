using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Common.Database.Configurations;

public class RuleConfiguration : IEntityTypeConfiguration<Rule>
{
    public void Configure(EntityTypeBuilder<Rule> rule)
    {
        rule.HasOne<EntityType>().WithMany().HasForeignKey(r => r.EntityTypeId);

        // Without one of its parts a rule says something else, or nothing at all. So it's deleted along with them.
        rule.HasOne<Property>().WithMany().HasForeignKey(r => r.PropertyId).OnDelete(DeleteBehavior.Cascade);
        rule.HasOne<Relationship>().WithMany().HasForeignKey(r => r.RelationshipId).OnDelete(DeleteBehavior.Cascade);
        rule.HasOne<Property>().WithMany().HasForeignKey(r => r.ConditionPropertyId).OnDelete(DeleteBehavior.Cascade);
        rule.HasOne<Option>().WithMany().HasForeignKey(r => r.ConditionOptionId).OnDelete(DeleteBehavior.Cascade);

        // Stored as text, so the order of the sides in code has no meaning
        rule.Property(r => r.Side).HasConversion<string>().HasMaxLength(20);

        // The same rule twice would report every gap twice
        rule.HasIndex(r => new
        {
            r.PropertyId,
            r.RelationshipId,
            r.Side,
            r.ConditionPropertyId,
            r.ConditionOptionId,
            r.ConditionYesNo,
        }).IsUnique().AreNullsDistinct(false);

        rule.ToTable(table =>
        {
            table.HasCheckConstraint(
                "CK_Rules_PropertyOrRelationship",
                """
                num_nonnulls("PropertyId", "RelationshipId") = 1
                AND ("RelationshipId" IS NULL) = ("Side" IS NULL)
                """);
            table.HasCheckConstraint(
                "CK_Rules_Condition",
                """
                num_nonnulls("ConditionOptionId", "ConditionYesNo") = num_nonnulls("ConditionPropertyId")
                AND ("ConditionPropertyId" IS NULL OR "RelationshipId" IS NOT NULL)
                """);
        });
    }
}
