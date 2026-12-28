using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Common.Database.Configurations;

public class EntityConfiguration : IEntityTypeConfiguration<Entity>
{
    public void Configure(EntityTypeBuilder<Entity> entity)
    {
        entity.Property(e => e.Name).HasMaxLength(Entity.NameMaxLength);
        entity.HasOne<EntityType>().WithMany().HasForeignKey(e => e.EntityTypeId);
        entity.HasMany(e => e.Values).WithOne().HasForeignKey(v => v.EntityId);
    }
}
