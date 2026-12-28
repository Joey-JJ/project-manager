using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Gaps.GetGapCount;

/// <summary>The number of gaps in the workspace. Every page shows it, so it doesn't load the gaps themselves.</summary>
public class GetGapCountHandler(AppDbContext db)
{
    public async Task<Result<GetGapCountResponse>> Handle(GetGapCountQuery query, CancellationToken ct)
    {
        var types = db.EntityTypes.Where(t => t.WorkspaceId == query.WorkspaceId);
        var rules = db.Rules.Where(r => types.Any(t => t.Id == r.EntityTypeId));
        var entities = db.Entities.Where(e => types.Any(t => t.Id == e.EntityTypeId));

        var count = await Gap.Find(rules, entities, db.Values, db.Links).CountAsync(ct);

        return new GetGapCountResponse(count);
    }
}
