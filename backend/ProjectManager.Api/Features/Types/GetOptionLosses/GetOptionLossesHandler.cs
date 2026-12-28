using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Types.GetOptionLosses;

/// <summary>What deleting the option would also delete at this moment, to warn the modeller.</summary>
public class GetOptionLossesHandler(AppDbContext db)
{
    public async Task<Result<GetOptionLossesResponse>> Handle(GetOptionLossesQuery query, CancellationToken ct)
    {
        var losses = await db.Options
            .AsNoTracking()
            .Where(o => o.Id == query.OptionId
                && o.PropertyId == query.PropertyId
                && db.EntityTypes.Any(t =>
                    t.Id == query.TypeId
                    && t.WorkspaceId == query.WorkspaceId
                    && t.Properties.Any(p => p.Id == o.PropertyId)))
            .Select(o => new GetOptionLossesResponse(
                db.Values.Count(v => v.OptionId == o.Id),
                db.Rules.Where(r => r.ConditionOptionId == o.Id).Select(r => r.Id).ToList()))
            .SingleOrDefaultAsync(ct);

        return losses is null
            ? Error.NotFound("This option doesn't exist anymore.")
            : losses;
    }
}
