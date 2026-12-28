using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Types.ReorderOptions;

/// <summary>Changes the order of the options, which is also the order of the columns on a board.</summary>
public class ReorderOptionsHandler(AppDbContext db)
{
    public async Task<Result<Done>> Handle(ReorderOptionsCommand command, CancellationToken ct)
    {
        var property = await db.EntityTypes
            .Where(t => t.Id == command.TypeId && t.WorkspaceId == command.WorkspaceId)
            .SelectMany(t => t.Properties)
            .Where(p => p.Id == command.PropertyId)
            .Include(p => p.Options)
            .SingleOrDefaultAsync(ct);

        if (property is null)
            return Error.NotFound("This property doesn't exist.");

        // Someone else can add an option while this order is being made
        if (!property.HasExactlyOptions(command.OptionIds))
            return Error.Conflict("The options have changed in the meantime. Try again.");

        property.ReorderOptions(command.OptionIds);
        await db.SaveChangesAsync(ct);

        return new Done();
    }
}
