namespace ProjectManager.Api.Features.Entities.GetEntities;

public record GetEntitiesQuery(Guid WorkspaceId, Guid TypeId);

/// <param name="Entities">In the order they were added.</param>
public record GetEntitiesResponse(IReadOnlyList<EntityListItem> Entities);

/// <param name="Id">The entity's ID.</param>
/// <param name="Name">The entity's name.</param>
/// <param name="Values">The values that are filled in, as text per property ID.</param>
public record EntityListItem(Guid Id, string Name, IReadOnlyDictionary<Guid, string> Values);
