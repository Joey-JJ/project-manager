using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Common.Database.Configurations;

public class EntityTypeConfiguration : IEntityTypeConfiguration<EntityType>
{
    public void Configure(EntityTypeBuilder<EntityType> entityType)
    {
        entityType.Property(t => t.Name)
            .HasMaxLength(EntityType.NameMaxLength)
            .UseCollation(Collations.CaseInsensitive);
        entityType.HasOne<Workspace>().WithMany().HasForeignKey(t => t.WorkspaceId);
        entityType.HasMany(t => t.Properties).WithOne().HasForeignKey(p => p.EntityTypeId);
        entityType.HasIndex(t => new { t.WorkspaceId, t.Name }).IsUnique();
    }
}
