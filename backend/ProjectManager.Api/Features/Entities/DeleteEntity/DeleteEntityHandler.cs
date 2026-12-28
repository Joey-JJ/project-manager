using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Entities.DeleteEntity;

public class DeleteEntityHandler(AppDbContext db)
{
    public async Task<Result<Done>> Handle(DeleteEntityCommand command, CancellationToken ct)
    {
        var entity = await db.EntityTypes
            .Where(t => t.Id == command.TypeId && t.WorkspaceId == command.WorkspaceId)
            .SelectMany(t => db.Entities.Where(e => e.EntityTypeId == t.Id))
            .SingleOrDefaultAsync(e => e.Id == command.EntityId, ct);

        if (entity is null)
            return Error.NotFound("This doesn't exist anymore.");

        // The database deletes its values and links along with it
        db.Entities.Remove(entity);
        await db.SaveChangesAsync(ct);

        return new Done();
    }
}
