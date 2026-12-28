using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Relationships.GetRelationships;

/// <summary>All relationships in the workspace, in the alphabetical order of their sentences.</summary>
public class GetRelationshipsHandler(AppDbContext db)
{
    public async Task<Result<GetRelationshipsResponse>> Handle(GetRelationshipsQuery query, CancellationToken ct)
    {
        var relationships = await (
                from relationship in db.Relationships
                join source in db.EntityTypes on relationship.SourceTypeId equals source.Id
                join target in db.EntityTypes on relationship.TargetTypeId equals target.Id
                where relationship.WorkspaceId == query.WorkspaceId
                orderby source.Name, relationship.Name, target.Name
                select new RelationshipDetails(
                    relationship.Id,
                    relationship.Name,
                    relationship.InverseName,
                    new RelationshipSide(source.Id, source.Name),
                    new RelationshipSide(target.Id, target.Name)))
            .AsNoTracking()
            .ToListAsync(ct);

        return new GetRelationshipsResponse(relationships);
    }
}
