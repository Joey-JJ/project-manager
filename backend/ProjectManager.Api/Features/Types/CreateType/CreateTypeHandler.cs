using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Types.CreateType;

public class CreateTypeHandler(AppDbContext db)
{
    public async Task<Result<CreateTypeResponse>> Handle(CreateTypeCommand command, CancellationToken ct)
    {
        var type = new EntityType(command.WorkspaceId, command.Name);

        var nameTaken = await db.EntityTypes.AnyAsync(
            t => t.WorkspaceId == type.WorkspaceId && t.Name == type.Name, ct);

        if (nameTaken)
            return Error.Conflict("A type with this name already exists.", nameof(command.Name));

        db.EntityTypes.Add(type);
        await db.SaveChangesAsync(ct);

        return new CreateTypeResponse(type.Id);
    }
}
