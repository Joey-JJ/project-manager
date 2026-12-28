namespace ProjectManager.Api.Features.Types.GetOptionLosses;

public record GetOptionLossesQuery(Guid WorkspaceId, Guid TypeId, Guid PropertyId, Guid OptionId);

/// <summary>What is lost along with an option.</summary>
/// <param name="EntityCount">How many entities have it as their value.</param>
/// <param name="RuleIds">The rules that use it in their condition.</param>
public record GetOptionLossesResponse(int EntityCount, IReadOnlyList<Guid> RuleIds);
