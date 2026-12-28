namespace ProjectManager.Api.Features.Relationships.GetRelationshipLosses;

public record GetRelationshipLossesQuery(Guid WorkspaceId, Guid RelationshipId);

/// <summary>What is lost along with a relationship.</summary>
/// <param name="LinkCount">How many links are based on it.</param>
/// <param name="RuleIds">The rules about it.</param>
public record GetRelationshipLossesResponse(int LinkCount, IReadOnlyList<Guid> RuleIds);
