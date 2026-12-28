using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Entities.CreateLink;

public class CreateLinkHandler(AppDbContext db)
{
    public async Task<Result<CreateLinkResponse>> Handle(CreateLinkCommand command, CancellationToken ct)
    {
        var relationship = await db.Relationships
            .AsNoTracking()
            .SingleOrDefaultAsync(r => r.Id == command.RelationshipId && r.WorkspaceId == command.WorkspaceId, ct);

        if (relationship is null)
            return Error.Validation("This relationship doesn't exist anymore.", nameof(command.RelationshipId));

        var source = await FindEntity(command.SourceEntityId, relationship.SourceTypeId, ct);
        if (source is null)
            return Error.Validation(
                "This doesn't exist anymore, or doesn't fit this relationship.", nameof(command.SourceEntityId));

        var target = await FindEntity(command.TargetEntityId, relationship.TargetTypeId, ct);
        if (target is null)
            return Error.Validation(
                "This doesn't exist anymore, or doesn't fit this relationship.", nameof(command.TargetEntityId));

        if (source.Id == target.Id)
            return Error.Validation($"{source.Name} can't be linked to itself.", nameof(command.TargetEntityId));

        var alreadyLinked = await db.Links.AnyAsync(
            l => l.RelationshipId == relationship.Id
                && l.SourceEntityId == source.Id
                && l.TargetEntityId == target.Id,
            ct);

        if (alreadyLinked)
            return Error.Conflict($"{source.Name} and {target.Name} are already linked by this relationship.");

        var link = new Link(relationship, source, target);

        db.Links.Add(link);
        await db.SaveChangesAsync(ct);

        return new CreateLinkResponse(link.Id);
    }

    // The relationship is from this workspace, so an entity of one of its types is too
    private Task<Entity?> FindEntity(Guid entityId, Guid typeId, CancellationToken ct) =>
        db.Entities
            .AsNoTracking()
            .SingleOrDefaultAsync(e => e.Id == entityId && e.EntityTypeId == typeId, ct);
}
