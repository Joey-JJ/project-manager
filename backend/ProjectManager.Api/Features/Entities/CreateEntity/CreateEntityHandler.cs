using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Entities.CreateEntity;

public class CreateEntityHandler(AppDbContext db)
{
    public async Task<Result<CreateEntityResponse>> Handle(CreateEntityCommand command, CancellationToken ct)
    {
        var type = await db.EntityTypes
            .AsNoTracking()
            .Include(t => t.Properties)
            .ThenInclude(p => p.Options)
            .SingleOrDefaultAsync(t => t.Id == command.TypeId && t.WorkspaceId == command.WorkspaceId, ct);

        if (type is null)
            return Error.NotFound("This type doesn't exist.");

        var memberIds = await db.Members
            .Where(m => m.WorkspaceId == command.WorkspaceId)
            .Select(m => m.UserId)
            .ToHashSetAsync(ct);

        var entity = new Entity(type.Id, command.Name);

        if (entity.SetValues(type, command.Values, memberIds).HasFailed(out var error))
            return error;

        db.Entities.Add(entity);
        await db.SaveChangesAsync(ct);

        return new CreateEntityResponse(entity.Id);
    }
}
