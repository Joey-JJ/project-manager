using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Types.DeleteType;

public class DeleteTypeHandler(AppDbContext db)
{
    public async Task<Result<Done>> Handle(DeleteTypeCommand command, CancellationToken ct)
    {
        // In one statement, in which the database also deletes the properties, entities and relationships of the type, and
        // everything that depends on those
        var deleted = await db.EntityTypes
            .Where(t => t.Id == command.TypeId && t.WorkspaceId == command.WorkspaceId)
            .ExecuteDeleteAsync(ct);

        return deleted == 0
            ? Error.NotFound("This type doesn't exist anymore.")
            : new Done();
    }
}
