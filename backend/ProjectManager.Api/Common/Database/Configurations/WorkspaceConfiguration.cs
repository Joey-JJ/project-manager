using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Common.Database.Configurations;

public class WorkspaceConfiguration : IEntityTypeConfiguration<Workspace>
{
    public void Configure(EntityTypeBuilder<Workspace> workspace)
    {
        workspace.Property(w => w.Name).HasMaxLength(Workspace.NameMaxLength);
        workspace.HasMany(w => w.Members).WithOne().HasForeignKey(m => m.WorkspaceId);
    }
}
