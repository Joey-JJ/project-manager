namespace ProjectManager.Api.Features.Types.GetTypeLosses;

public record GetTypeLossesQuery(Guid WorkspaceId, Guid TypeId);

/// <summary>What is lost along with a type.</summary>
/// <param name="EntityCount">How many entities of the type there are. Their values are lost too.</param>
/// <param name="PropertyNames">The names of its properties.</param>
/// <param name="RelationshipIds">The relationships that have the type on either side.</param>
/// <param name="LinkCount">How many links those relationships have together.</param>
/// <param name="RuleIds">The rules for the type itself, and those for other types that use one of its relationships.</param>
public record GetTypeLossesResponse(
    int EntityCount,
    IReadOnlyList<string> PropertyNames,
    IReadOnlyList<Guid> RelationshipIds,
    int LinkCount,
    IReadOnlyList<Guid> RuleIds);
