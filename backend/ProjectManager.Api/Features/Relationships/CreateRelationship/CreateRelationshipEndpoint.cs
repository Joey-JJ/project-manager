using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Relationships.CreateRelationship;

public static class CreateRelationshipEndpoint
{
    public static void MapCreateRelationship(this IEndpointRouteBuilder app) =>
        app.MapPost("/api/workspaces/{workspaceId:guid}/relationships", async (
                Guid workspaceId,
                CreateRelationshipRequest request,
                CreateRelationshipHandler handler,
                CancellationToken ct) =>
            {
                var command = new CreateRelationshipCommand(
                    workspaceId, request.SourceTypeId, request.TargetTypeId, request.Name, request.InverseName);
                var result = await handler.Handle(command, ct);
                return result.ToHttpResult();
            })
            .WithName("CreateRelationship")
            .RequireModeller()
            .Produces<CreateRelationshipResponse>()
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound)
            .ProducesProblem(StatusCodes.Status409Conflict);
}
