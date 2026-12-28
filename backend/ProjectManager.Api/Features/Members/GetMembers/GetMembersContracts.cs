using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Members.GetMembers;

public record GetMembersQuery(Guid WorkspaceId, Guid UserId);

public record GetMembersResponse(IReadOnlyList<MemberListItem> Members);

/// <param name="UserId">The ID of the user who is the member.</param>
/// <param name="FullName">The user's full name, which other members can have too.</param>
/// <param name="Email">The user's email address, or null when a contributor asks.</param>
/// <param name="Role">The member's role in this workspace.</param>
public record MemberListItem(Guid UserId, string FullName, string? Email, MemberRole Role);
