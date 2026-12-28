namespace ProjectManager.Api.Domain;

/// <summary>A user who belongs to a workspace, with a role that only counts there.</summary>
public class Member
{
    public Member(Guid workspaceId, Guid userId, MemberRole role)
    {
        WorkspaceId = workspaceId;
        UserId = userId;
        Role = Guard.Defined(role);
    }

    public Guid WorkspaceId { get; private set; }
    public Guid UserId { get; private set; }
    public MemberRole Role { get; private set; }

    public void ChangeRole(MemberRole role) => Role = Guard.Defined(role);
}
