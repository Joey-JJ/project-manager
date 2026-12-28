using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Workspaces.CreateWorkspace;

public class CreateWorkspaceHandler(AppDbContext db)
{
    public async Task<Result<CreateWorkspaceResponse>> Handle(CreateWorkspaceCommand command, CancellationToken ct)
    {
        var workspace = new Workspace(command.Name, command.UserId);

        db.Workspaces.Add(workspace);
        await db.SaveChangesAsync(ct);

        return new CreateWorkspaceResponse(workspace.Id);
    }
}
