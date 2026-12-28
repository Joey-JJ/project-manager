using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Types.GetTypeLosses;

/// <summary>What deleting the type would also delete at this moment, to warn the modeller.</summary>
public class GetTypeLossesHandler(AppDbContext db)
{
    public async Task<Result<GetTypeLossesResponse>> Handle(GetTypeLossesQuery query, CancellationToken ct)
    {
        var typeExists = await db.EntityTypes.AnyAsync(
            t => t.Id == query.TypeId && t.WorkspaceId == query.WorkspaceId, ct);

        if (!typeExists)
            return Error.NotFound("This type doesn't exist anymore.");

        var entityCount = await db.Entities.CountAsync(e => e.EntityTypeId == query.TypeId, ct);

        var propertyNames = await db.Properties
            .Where(p => p.EntityTypeId == query.TypeId)
            // New IDs are always higher than earlier ones
            .OrderBy(p => p.Id)
            .Select(p => p.Name)
            .ToListAsync(ct);

        var relationshipIds = await db.Relationships
            .Where(r => r.SourceTypeId == query.TypeId || r.TargetTypeId == query.TypeId)
            .Select(r => r.Id)
            .ToListAsync(ct);

        var linkCount = await db.Links.CountAsync(l => relationshipIds.Contains(l.RelationshipId), ct);

        // Includes rules with a condition on one of its properties, because those are about one of its relationships
        var ruleIds = await db.Rules
            .Where(r => r.EntityTypeId == query.TypeId
                || (r.RelationshipId != null && relationshipIds.Contains(r.RelationshipId.Value)))
            .Select(r => r.Id)
            .ToListAsync(ct);

        return new GetTypeLossesResponse(entityCount, propertyNames, relationshipIds, linkCount, ruleIds);
    }
}
