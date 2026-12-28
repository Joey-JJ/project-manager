namespace ProjectManager.Api.Features.Types.DeleteProperty;

public record DeletePropertyCommand(Guid WorkspaceId, Guid TypeId, Guid PropertyId);
