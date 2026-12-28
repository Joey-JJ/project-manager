using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Common.Database.Configurations;

public class PropertyConfiguration : IEntityTypeConfiguration<Property>
{
    public void Configure(EntityTypeBuilder<Property> property)
    {
        property.Property(p => p.Name)
            .HasMaxLength(Property.NameMaxLength)
            .UseCollation(Collations.CaseInsensitive);
        // Stored as text, so the order of the property types in code has no meaning
        property.Property(p => p.PropertyType).HasConversion<string>().HasMaxLength(20);
        property.HasMany(p => p.Options).WithOne().HasForeignKey(o => o.PropertyId);
        property.HasIndex(p => new { p.EntityTypeId, p.Name }).IsUnique();
    }
}
