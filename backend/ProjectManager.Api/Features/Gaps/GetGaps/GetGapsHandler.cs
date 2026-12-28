using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Gaps.GetGaps;

/// <summary>All gaps in the workspace, or those of one entity.</summary>
public class GetGapsHandler(AppDbContext db)
{
    public async Task<Result<GetGapsResponse>> Handle(GetGapsQuery query, CancellationToken ct)
    {
        var types = db.EntityTypes.Where(t => t.WorkspaceId == query.WorkspaceId);
        var rules = db.Rules.Where(r => types.Any(t => t.Id == r.EntityTypeId));
        var entities = db.Entities.Where(e => types.Any(t => t.Id == e.EntityTypeId));

        if (query.EntityId is { } entityId)
        {
            entities = entities.Where(e => e.Id == entityId);
            if (!await entities.AnyAsync(ct))
                return Error.NotFound("This doesn't exist anymore.");
        }

        var gaps = await (
                from gap in Gap.Find(rules, entities, db.Values, db.Links)
                join entity in db.Entities on gap.EntityId equals entity.Id
                join type in db.EntityTypes on entity.EntityTypeId equals type.Id
                // New IDs are always higher than earlier ones, so entities and rules are in the order they were added
                orderby type.Name, entity.Id, gap.RuleId
                select new GapDetails(gap.RuleId, entity.Id, entity.Name))
            .AsNoTracking()
            .ToListAsync(ct);

        return new GetGapsResponse(gaps);
    }
}
