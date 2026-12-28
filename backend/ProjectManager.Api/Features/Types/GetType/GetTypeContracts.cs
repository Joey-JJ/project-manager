using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Types.GetType;

public record GetTypeQuery(Guid WorkspaceId, Guid TypeId);

/// <param name="Id">The type's ID.</param>
/// <param name="Name">The type's name.</param>
/// <param name="Properties">In the order they were added.</param>
public record GetTypeResponse(Guid Id, string Name, IReadOnlyList<PropertyDetails> Properties);

/// <param name="Id">The property's ID.</param>
/// <param name="Name">The property's name.</param>
/// <param name="PropertyType">The kind of value it holds.</param>
/// <param name="Options">In the modeller's order. Empty unless this is a choice property.</param>
public record PropertyDetails(
    Guid Id, string Name, PropertyType PropertyType, IReadOnlyList<OptionDetails> Options);

public record OptionDetails(Guid Id, string Name);
