using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Types.GetType;

/// <summary>One type with everything a screen needs to show or fill in its properties.</summary>
public class GetTypeHandler(AppDbContext db)
{
    public async Task<Result<GetTypeResponse>> Handle(GetTypeQuery query, CancellationToken ct)
    {
        var type = await db.EntityTypes
            .AsNoTracking()
            .Where(t => t.Id == query.TypeId && t.WorkspaceId == query.WorkspaceId)
            .Select(t => new GetTypeResponse(
                t.Id,
                t.Name,
                t.Properties
                    // New IDs are always higher than earlier ones, so this is the order they were added in
                    .OrderBy(p => p.Id)
                    .Select(p => new PropertyDetails(
                        p.Id,
                        p.Name,
                        p.PropertyType,
                        p.Options
                            .OrderBy(o => o.Position)
                            // Two options that were added at the same moment can share a position
                            .ThenBy(o => o.Id)
                            .Select(o => new OptionDetails(o.Id, o.Name))
                            .ToList()))
                    .ToList()))
            .SingleOrDefaultAsync(ct);

        return type is null ? Error.NotFound("This type doesn't exist.") : type;
    }
}
