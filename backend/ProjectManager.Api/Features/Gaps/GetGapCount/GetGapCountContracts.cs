namespace ProjectManager.Api.Features.Gaps.GetGapCount;

public record GetGapCountQuery(Guid WorkspaceId);

/// <param name="Count">The number of gaps in the workspace.</param>
public record GetGapCountResponse(int Count);
