namespace ProjectManager.Api.Features.Relationships.DeleteRelationship;

public record DeleteRelationshipCommand(Guid WorkspaceId, Guid RelationshipId);
