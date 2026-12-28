using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Workspaces.GetWorkspace;

/// <summary>One workspace, with the user's own role in it.</summary>
public class GetWorkspaceHandler(AppDbContext db)
{
    public async Task<Result<GetWorkspaceResponse>> Handle(GetWorkspaceQuery query, CancellationToken ct)
    {
        var workspace = await db.Workspaces
            .AsNoTracking()
            .Where(w => w.Id == query.WorkspaceId)
            .SelectMany(
                w => w.Members.Where(m => m.UserId == query.UserId),
                (w, member) => new GetWorkspaceResponse(w.Id, w.Name, member.Role))
            .SingleOrDefaultAsync(ct);

        return workspace is null ? Error.NotFound("This workspace no longer exists.") : workspace;
    }
}
