using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Types.CreateProperty;

public class CreatePropertyHandler(AppDbContext db)
{
    public async Task<Result<CreatePropertyResponse>> Handle(CreatePropertyCommand command, CancellationToken ct)
    {
        var typeExists = await db.EntityTypes.AnyAsync(
            t => t.Id == command.TypeId && t.WorkspaceId == command.WorkspaceId, ct);

        if (!typeExists)
            return Error.NotFound("This type doesn't exist.");

        var property = new Property(command.TypeId, command.Name, command.PropertyType);

        var nameTaken = await db.Properties.AnyAsync(
            p => p.EntityTypeId == property.EntityTypeId && p.Name == property.Name, ct);

        if (nameTaken)
            return Error.Conflict("This type already has a property with this name.", nameof(command.Name));

        db.Properties.Add(property);
        await db.SaveChangesAsync(ct);

        return new CreatePropertyResponse(property.Id);
    }
}
