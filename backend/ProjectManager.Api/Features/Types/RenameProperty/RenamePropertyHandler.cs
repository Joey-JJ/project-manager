using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Types.RenameProperty;

public class RenamePropertyHandler(AppDbContext db)
{
    public async Task<Result<Done>> Handle(RenamePropertyCommand command, CancellationToken ct)
    {
        var property = await db.EntityTypes
            .Where(t => t.Id == command.TypeId && t.WorkspaceId == command.WorkspaceId)
            .SelectMany(t => t.Properties)
            .Where(p => p.Id == command.PropertyId)
            .SingleOrDefaultAsync(ct);

        if (property is null)
            return Error.NotFound("This property doesn't exist.");

        property.Rename(command.Name);

        var nameTaken = await db.Properties.AnyAsync(
            p => p.EntityTypeId == property.EntityTypeId && p.Id != property.Id && p.Name == property.Name, ct);

        if (nameTaken)
            return Error.Conflict("This type already has a property with this name.", nameof(command.Name));

        await db.SaveChangesAsync(ct);

        return new Done();
    }
}
