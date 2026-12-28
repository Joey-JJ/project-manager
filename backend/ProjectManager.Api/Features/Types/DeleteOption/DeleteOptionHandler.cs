using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Types.DeleteOption;

public class DeleteOptionHandler(AppDbContext db)
{
    public async Task<Result<Done>> Handle(DeleteOptionCommand command, CancellationToken ct)
    {
        // In one statement, in which the database also deletes the values that are this option and the rules that use it
        var deleted = await db.Options
            .Where(o => o.Id == command.OptionId
                && o.PropertyId == command.PropertyId
                && db.EntityTypes.Any(t =>
                    t.Id == command.TypeId
                    && t.WorkspaceId == command.WorkspaceId
                    && t.Properties.Any(p => p.Id == o.PropertyId)))
            .ExecuteDeleteAsync(ct);

        return deleted == 0
            ? Error.NotFound("This option doesn't exist anymore.")
            : new Done();
    }
}
