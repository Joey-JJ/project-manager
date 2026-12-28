using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Entities.GetEntities;

/// <summary>All entities of one type. The front end sorts and filters them.</summary>
public class GetEntitiesHandler(AppDbContext db)
{
    public async Task<Result<GetEntitiesResponse>> Handle(GetEntitiesQuery query, CancellationToken ct)
    {
        var typeExists = await db.EntityTypes.AnyAsync(
            t => t.Id == query.TypeId && t.WorkspaceId == query.WorkspaceId, ct);

        if (!typeExists)
            return Error.NotFound("This type doesn't exist.");

        var entities = await db.Entities
            .AsNoTracking()
            .Include(e => e.Values)
            .Where(e => e.EntityTypeId == query.TypeId)
            // New IDs are always higher than earlier ones, so this is the order they were added in
            .OrderBy(e => e.Id)
            .ToListAsync(ct);

        // Not part of the query, because the database can't write a value as text
        return new GetEntitiesResponse(entities
            .Select(e => new EntityListItem(
                e.Id, e.Name, e.Values.ToDictionary(v => v.PropertyId, v => v.ToText())))
            .ToList());
    }
}
