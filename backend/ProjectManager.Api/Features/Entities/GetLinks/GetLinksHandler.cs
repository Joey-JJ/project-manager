using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Entities.GetLinks;

/// <summary>All links of one entity, on both sides of every relationship.</summary>
public class GetLinksHandler(AppDbContext db)
{
    public async Task<Result<GetLinksResponse>> Handle(GetLinksQuery query, CancellationToken ct)
    {
        var entityExists = await db.EntityTypes
            .Where(t => t.WorkspaceId == query.WorkspaceId)
            .AnyAsync(t => db.Entities.Any(e => e.Id == query.EntityId && e.EntityTypeId == t.Id), ct);

        if (!entityExists)
            return Error.NotFound("This doesn't exist anymore.");

        // Both entities of a link are always from the same workspace
        var links = await (
                from link in db.Links
                join source in db.Entities on link.SourceEntityId equals source.Id
                join target in db.Entities on link.TargetEntityId equals target.Id
                where source.Id == query.EntityId || target.Id == query.EntityId
                // New IDs are always higher than earlier ones, so this is the order they were added in
                orderby link.Id
                select new LinkDetails(
                    link.Id,
                    link.RelationshipId,
                    new LinkSide(source.Id, source.Name),
                    new LinkSide(target.Id, target.Name)))
            .AsNoTracking()
            .ToListAsync(ct);

        return new GetLinksResponse(links);
    }
}
