namespace ProjectManager.Api.Features.Entities.DeleteLink;

public record DeleteLinkCommand(Guid WorkspaceId, Guid LinkId);
