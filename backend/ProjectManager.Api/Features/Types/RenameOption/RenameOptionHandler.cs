using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Types.RenameOption;

public class RenameOptionHandler(AppDbContext db)
{
    public async Task<Result<Done>> Handle(RenameOptionCommand command, CancellationToken ct)
    {
        var option = await db.EntityTypes
            .Where(t => t.Id == command.TypeId && t.WorkspaceId == command.WorkspaceId)
            .SelectMany(t => t.Properties)
            .Where(p => p.Id == command.PropertyId)
            .SelectMany(p => p.Options)
            .SingleOrDefaultAsync(o => o.Id == command.OptionId, ct);

        if (option is null)
            return Error.NotFound("This option doesn't exist.");

        option.Rename(command.Name);

        var nameTaken = await db.Options.AnyAsync(
            o => o.PropertyId == option.PropertyId && o.Id != option.Id && o.Name == option.Name, ct);

        if (nameTaken)
            return Error.Conflict("This property already has an option with this name.", nameof(command.Name));

        await db.SaveChangesAsync(ct);

        return new Done();
    }
}
