namespace ProjectManager.Api.Features.Gaps.GetGaps;

/// <param name="WorkspaceId">The workspace to look in.</param>
/// <param name="EntityId">Only the gaps of this entity, or null for all gaps in the workspace.</param>
public record GetGapsQuery(Guid WorkspaceId, Guid? EntityId);

/// <param name="Gaps">In order of type, then the entity, then the rule. The front end sorts the entities by name.</param>
public record GetGapsResponse(IReadOnlyList<GapDetails> Gaps);

/// <summary>One place where an entity doesn't meet a rule.</summary>
/// <param name="RuleId">The rule that isn't met. It also says which type the entity has.</param>
/// <param name="EntityId">The entity that doesn't meet it.</param>
/// <param name="EntityName">The name of that entity.</param>
public record GapDetails(Guid RuleId, Guid EntityId, string EntityName);
