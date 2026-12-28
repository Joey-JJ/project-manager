using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Types.RenameType;

public class RenameTypeHandler(AppDbContext db)
{
    public async Task<Result<Done>> Handle(RenameTypeCommand command, CancellationToken ct)
    {
        var type = await db.EntityTypes.SingleOrDefaultAsync(
            t => t.Id == command.TypeId && t.WorkspaceId == command.WorkspaceId, ct);

        if (type is null)
            return Error.NotFound("This type doesn't exist.");

        type.Rename(command.Name);

        var nameTaken = await db.EntityTypes.AnyAsync(
            t => t.WorkspaceId == type.WorkspaceId && t.Id != type.Id && t.Name == type.Name, ct);

        if (nameTaken)
            return Error.Conflict("A type with this name already exists.", nameof(command.Name));

        await db.SaveChangesAsync(ct);

        return new Done();
    }
}
