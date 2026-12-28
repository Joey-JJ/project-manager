using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Entities.UpdateEntity;

public class UpdateEntityHandler(AppDbContext db)
{
    public async Task<Result<Done>> Handle(UpdateEntityCommand command, CancellationToken ct)
    {
        // A name can be left out, which [Required] on the request doesn't allow
        if (command.Name is not null && string.IsNullOrWhiteSpace(command.Name))
            return Error.Validation("Enter a name.", nameof(command.Name));

        var type = await db.EntityTypes
            .AsNoTracking()
            .Include(t => t.Properties)
            .ThenInclude(p => p.Options)
            .SingleOrDefaultAsync(t => t.Id == command.TypeId && t.WorkspaceId == command.WorkspaceId, ct);

        if (type is null)
            return Error.NotFound("This type doesn't exist.");

        var entity = await db.Entities
            .Include(e => e.Values)
            .SingleOrDefaultAsync(e => e.Id == command.EntityId && e.EntityTypeId == type.Id, ct);

        if (entity is null)
            return Error.NotFound("This doesn't exist anymore.");

        if (command.Name is not null)
            entity.Rename(command.Name);

        if (command.Values is not null)
        {
            var memberIds = await db.Members
                .Where(m => m.WorkspaceId == command.WorkspaceId)
                .Select(m => m.UserId)
                .ToHashSetAsync(ct);

            if (entity.SetValues(type, command.Values, memberIds).HasFailed(out var error))
                return error;
        }

        await db.SaveChangesAsync(ct);

        return new Done();
    }
}
