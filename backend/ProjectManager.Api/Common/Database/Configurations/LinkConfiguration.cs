using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Common.Database.Configurations;

public class LinkConfiguration : IEntityTypeConfiguration<Link>
{
    public void Configure(EntityTypeBuilder<Link> link)
    {
        link.HasOne<Relationship>().WithMany().HasForeignKey(l => l.RelationshipId);
        link.HasOne<Entity>().WithMany().HasForeignKey(l => l.SourceEntityId);
        link.HasOne<Entity>().WithMany().HasForeignKey(l => l.TargetEntityId);
        // The other way around is a different link, such as when two stories block each other
        link.HasIndex(l => new { l.RelationshipId, l.SourceEntityId, l.TargetEntityId }).IsUnique();
    }
}
