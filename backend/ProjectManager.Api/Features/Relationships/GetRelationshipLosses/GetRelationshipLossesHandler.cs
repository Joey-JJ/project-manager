using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Relationships.GetRelationshipLosses;

/// <summary>What deleting the relationship would also delete at this moment, to warn the modeller.</summary>
public class GetRelationshipLossesHandler(AppDbContext db)
{
    public async Task<Result<GetRelationshipLossesResponse>> Handle(GetRelationshipLossesQuery query, CancellationToken ct)
    {
        var losses = await db.Relationships
            .AsNoTracking()
            .Where(r => r.Id == query.RelationshipId && r.WorkspaceId == query.WorkspaceId)
            .Select(r => new GetRelationshipLossesResponse(
                db.Links.Count(l => l.RelationshipId == r.Id),
                db.Rules.Where(rule => rule.RelationshipId == r.Id).Select(rule => rule.Id).ToList()))
            .SingleOrDefaultAsync(ct);

        return losses is null
            ? Error.NotFound("This relationship doesn't exist anymore.")
            : losses;
    }
}
