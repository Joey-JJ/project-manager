namespace ProjectManager.Api.Features.Types.GetPropertyLosses;

public record GetPropertyLossesQuery(Guid WorkspaceId, Guid TypeId, Guid PropertyId);

/// <summary>What is lost along with a property.</summary>
/// <param name="EntityCount">How many entities have a value for it.</param>
/// <param name="RuleIds">The rules that require the property, or use it in their condition.</param>
public record GetPropertyLossesResponse(int EntityCount, IReadOnlyList<Guid> RuleIds);
