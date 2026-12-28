using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Types.CreateOption;

public class CreateOptionHandler(AppDbContext db)
{
    public async Task<Result<CreateOptionResponse>> Handle(CreateOptionCommand command, CancellationToken ct)
    {
        var property = await db.EntityTypes
            .Where(t => t.Id == command.TypeId && t.WorkspaceId == command.WorkspaceId)
            .SelectMany(t => t.Properties)
            .Where(p => p.Id == command.PropertyId)
            .Include(p => p.Options)
            .SingleOrDefaultAsync(ct);

        if (property is null)
            return Error.NotFound("This property doesn't exist.");

        if (property.PropertyType != PropertyType.Choice)
            return Error.Validation("Only a choice property has options.");

        var option = property.AddOption(command.Name);

        var nameTaken = await db.Options.AnyAsync(
            o => o.PropertyId == option.PropertyId && o.Name == option.Name, ct);

        if (nameTaken)
            return Error.Conflict("This property already has an option with this name.", nameof(command.Name));

        await db.SaveChangesAsync(ct);

        return new CreateOptionResponse(option.Id);
    }
}
