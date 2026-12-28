using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Relationships.RenameRelationship;

/// <summary>Changes the name and the inverse name of a relationship.</summary>
public class RenameRelationshipHandler(AppDbContext db)
{
    public async Task<Result<Done>> Handle(RenameRelationshipCommand command, CancellationToken ct)
    {
        var relationship = await db.Relationships.SingleOrDefaultAsync(
            r => r.Id == command.RelationshipId && r.WorkspaceId == command.WorkspaceId, ct);

        if (relationship is null)
            return Error.NotFound("This relationship doesn't exist.");

        relationship.Rename(command.Name, command.InverseName);

        var nameTaken = await db.Relationships.AnyAsync(
            r => r.Id != relationship.Id
                && r.SourceTypeId == relationship.SourceTypeId
                && r.TargetTypeId == relationship.TargetTypeId
                && r.Name == relationship.Name,
            ct);

        if (nameTaken)
            return Error.Conflict(
                "There's already a relationship with this name between these types.", nameof(command.Name));

        await db.SaveChangesAsync(ct);

        return new Done();
    }
}
