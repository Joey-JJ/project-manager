namespace ProjectManager.Api.Features.Entities.DeleteEntity;

public record DeleteEntityCommand(Guid WorkspaceId, Guid TypeId, Guid EntityId);
