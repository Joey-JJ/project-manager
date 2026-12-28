using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Types.DeleteProperty;

public class DeletePropertyHandler(AppDbContext db)
{
    public async Task<Result<Done>> Handle(DeletePropertyCommand command, CancellationToken ct)
    {
        // In one statement, in which the database also deletes its options, its values and the rules that use it
        var deleted = await db.Properties
            .Where(p => p.Id == command.PropertyId
                && db.EntityTypes.Any(t =>
                    t.Id == p.EntityTypeId && t.Id == command.TypeId && t.WorkspaceId == command.WorkspaceId))
            .ExecuteDeleteAsync(ct);

        return deleted == 0
            ? Error.NotFound("This property doesn't exist anymore.")
            : new Done();
    }
}
