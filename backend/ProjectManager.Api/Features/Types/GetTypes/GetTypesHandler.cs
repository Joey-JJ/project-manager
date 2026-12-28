using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Types.GetTypes;

/// <summary>All types in the workspace, in alphabetical order.</summary>
public class GetTypesHandler(AppDbContext db)
{
    public async Task<Result<GetTypesResponse>> Handle(GetTypesQuery query, CancellationToken ct)
    {
        var types = await db.EntityTypes
            .AsNoTracking()
            .Where(t => t.WorkspaceId == query.WorkspaceId)
            .OrderBy(t => t.Name)
            .Select(t => new TypeListItem(t.Id, t.Name))
            .ToListAsync(ct);

        return new GetTypesResponse(types);
    }
}
