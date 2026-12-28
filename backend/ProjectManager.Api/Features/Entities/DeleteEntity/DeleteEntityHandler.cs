using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Entities.DeleteEntity;

public class DeleteEntityHandler(AppDbContext db)
{
    public async Task<Result<Done>> Handle(DeleteEntityCommand command, CancellationToken ct)
    {
        // In one statement, in which the database also deletes its values and links
        var deleted = await db.Entities
            .Where(e => e.Id == command.EntityId
                && db.EntityTypes.Any(t =>
                    t.Id == e.EntityTypeId && t.Id == command.TypeId && t.WorkspaceId == command.WorkspaceId))
            .ExecuteDeleteAsync(ct);

        return deleted == 0
            ? Error.NotFound("This doesn't exist anymore.")
            : new Done();
    }
}
