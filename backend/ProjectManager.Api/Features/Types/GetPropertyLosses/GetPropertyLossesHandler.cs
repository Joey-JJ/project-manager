using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Types.GetPropertyLosses;

/// <summary>What deleting the property would also delete at this moment, to warn the modeller.</summary>
public class GetPropertyLossesHandler(AppDbContext db)
{
    public async Task<Result<GetPropertyLossesResponse>> Handle(GetPropertyLossesQuery query, CancellationToken ct)
    {
        var losses = await db.Properties
            .AsNoTracking()
            .Where(p => p.Id == query.PropertyId
                && db.EntityTypes.Any(t =>
                    t.Id == p.EntityTypeId && t.Id == query.TypeId && t.WorkspaceId == query.WorkspaceId))
            .Select(p => new GetPropertyLossesResponse(
                db.Values.Count(v => v.PropertyId == p.Id),
                db.Rules
                    .Where(r => r.PropertyId == p.Id || r.ConditionPropertyId == p.Id)
                    .Select(r => r.Id)
                    .ToList()))
            .SingleOrDefaultAsync(ct);

        return losses is null
            ? Error.NotFound("This property doesn't exist anymore.")
            : losses;
    }
}
