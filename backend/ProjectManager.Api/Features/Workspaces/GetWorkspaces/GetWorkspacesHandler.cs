using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Workspaces.GetWorkspaces;

/// <summary>The workspaces the user is a member of.</summary>
public class GetWorkspacesHandler(AppDbContext db)
{
    public async Task<Result<GetWorkspacesResponse>> Handle(GetWorkspacesQuery query, CancellationToken ct)
    {
        var workspaces = await db.Workspaces
            .AsNoTracking()
            .Where(w => w.Members.Any(m => m.UserId == query.UserId))
            // Names don't have to be unique, so the ID keeps the order the same every time
            .OrderBy(w => w.Name)
            .ThenBy(w => w.Id)
            .Select(w => new WorkspaceListItem(w.Id, w.Name))
            .ToListAsync(ct);

        return new GetWorkspacesResponse(workspaces);
    }
}
