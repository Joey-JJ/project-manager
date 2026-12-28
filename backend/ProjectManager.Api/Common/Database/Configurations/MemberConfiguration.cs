using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Common.Database.Configurations;

public class MemberConfiguration : IEntityTypeConfiguration<Member>
{
    public void Configure(EntityTypeBuilder<Member> member)
    {
        // A user is a member of a workspace only once
        member.HasKey(m => new { m.WorkspaceId, m.UserId });
        member.HasOne<User>().WithMany().HasForeignKey(m => m.UserId);

        // Stored as text, so the order of the roles in code has no meaning
        member.Property(m => m.Role).HasConversion<string>().HasMaxLength(20);
    }
}
