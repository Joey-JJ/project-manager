using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Workspaces.GetWorkspace;

public record GetWorkspaceQuery(Guid WorkspaceId, Guid UserId);

/// <param name="Id">The workspace's ID.</param>
/// <param name="Name">The workspace's name.</param>
/// <param name="Role">The role of the user who asks.</param>
public record GetWorkspaceResponse(Guid Id, string Name, MemberRole Role);
