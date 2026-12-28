using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Entities.GetEntity;

public class GetEntityHandler(AppDbContext db)
{
    public async Task<Result<GetEntityResponse>> Handle(GetEntityQuery query, CancellationToken ct)
    {
        var entity = await db.EntityTypes
            .AsNoTracking()
            .Where(t => t.Id == query.TypeId && t.WorkspaceId == query.WorkspaceId)
            .SelectMany(t => db.Entities.Where(e => e.EntityTypeId == t.Id))
            .Include(e => e.Values)
            .SingleOrDefaultAsync(e => e.Id == query.EntityId, ct);

        if (entity is null)
            return Error.NotFound("This doesn't exist anymore.");

        // Not part of the query, because the database can't write a value as text
        return new GetEntityResponse(
            entity.Id, entity.Name, entity.Values.ToDictionary(v => v.PropertyId, v => v.ToText()));
    }
}
