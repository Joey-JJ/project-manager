using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Types.GetPropertyLosses;

/// <summary>What deleting the property would also delete at this moment, to warn the modeller.</summary>
public class GetPropertyLossesHandler(AppDbContext db)
{
    public async Task<Result<GetPropertyLossesResponse>> Handle(GetPropertyLossesQuery query, CancellationToken ct)
    {
        var propertyExists = await db.EntityTypes.AnyAsync(
            t => t.Id == query.TypeId
                && t.WorkspaceId == query.WorkspaceId
                && t.Properties.Any(p => p.Id == query.PropertyId),
            ct);

        if (!propertyExists)
            return Error.NotFound("This property doesn't exist anymore.");

        var entityCount = await db.Values.CountAsync(v => v.PropertyId == query.PropertyId, ct);

        var optionNames = await db.Options
            .Where(o => o.PropertyId == query.PropertyId)
            .OrderBy(o => o.Position)
            .Select(o => o.Name)
            .ToListAsync(ct);

        var ruleIds = await db.Rules
            .Where(r => r.PropertyId == query.PropertyId || r.ConditionPropertyId == query.PropertyId)
            .Select(r => r.Id)
            .ToListAsync(ct);

        return new GetPropertyLossesResponse(entityCount, optionNames, ruleIds);
    }
}
