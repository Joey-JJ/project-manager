using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Common.Database.Configurations;

public class ValueConfiguration : IEntityTypeConfiguration<Value>
{
    public void Configure(EntityTypeBuilder<Value> value)
    {
        value.HasKey(v => new { v.EntityId, v.PropertyId });
        value.Property(v => v.Text).HasMaxLength(Value.LongTextMaxLength);
        value.HasOne<Property>().WithMany().HasForeignKey(v => v.PropertyId);

        // Without its option there's nothing left of the value, so the entity then has no value
        value.HasOne<Option>().WithMany().HasForeignKey(v => v.OptionId).OnDelete(DeleteBehavior.Cascade);
        value.HasOne<User>().WithMany().HasForeignKey(v => v.UserId).OnDelete(DeleteBehavior.Cascade);

        value.ToTable(table => table.HasCheckConstraint(
            "CK_Values_ExactlyOneFilledIn",
            """num_nonnulls("Text", "Number", "Date", "YesNo", "OptionId", "UserId") = 1"""));
    }
}
