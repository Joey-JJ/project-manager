using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Common.Database.Configurations;

public class RelationshipConfiguration : IEntityTypeConfiguration<Relationship>
{
    public void Configure(EntityTypeBuilder<Relationship> relationship)
    {
        relationship.Property(r => r.Name)
            .HasMaxLength(Relationship.NameMaxLength)
            .UseCollation(Collations.CaseInsensitive);
        relationship.Property(r => r.InverseName).HasMaxLength(Relationship.NameMaxLength);
        relationship.HasOne<Workspace>().WithMany().HasForeignKey(r => r.WorkspaceId);
        relationship.HasOne<EntityType>().WithMany().HasForeignKey(r => r.SourceTypeId);
        relationship.HasOne<EntityType>().WithMany().HasForeignKey(r => r.TargetTypeId);
        // Different types can use the same name, such as "has", but the same sentence can't exist twice
        relationship.HasIndex(r => new { r.SourceTypeId, r.TargetTypeId, r.Name }).IsUnique();
    }
}
