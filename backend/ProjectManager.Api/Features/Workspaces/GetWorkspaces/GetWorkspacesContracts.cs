namespace ProjectManager.Api.Features.Workspaces.GetWorkspaces;

public record GetWorkspacesQuery(Guid UserId);

public record GetWorkspacesResponse(IReadOnlyList<WorkspaceListItem> Workspaces);

public record WorkspaceListItem(Guid Id, string Name);
