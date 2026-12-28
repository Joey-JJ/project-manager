namespace ProjectManager.Api.Features.Entities.GetEntity;

public record GetEntityQuery(Guid WorkspaceId, Guid TypeId, Guid EntityId);

/// <param name="Id">The entity's ID.</param>
/// <param name="Name">The entity's name.</param>
/// <param name="Values">The values that are filled in, as text per property ID.</param>
public record GetEntityResponse(Guid Id, string Name, IReadOnlyDictionary<Guid, string> Values);
