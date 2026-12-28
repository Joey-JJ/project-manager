using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Entities.CreateLink;

public static class CreateLinkEndpoint
{
    public static void MapCreateLink(this IEndpointRouteBuilder app) =>
        app.MapPost("/api/workspaces/{workspaceId:guid}/links", async (
                Guid workspaceId,
                CreateLinkRequest request,
                CreateLinkHandler handler,
                CancellationToken ct) =>
            {
                var command = new CreateLinkCommand(
                    workspaceId, request.RelationshipId, request.SourceEntityId, request.TargetEntityId);
                var result = await handler.Handle(command, ct);
                return result.ToHttpResult();
            })
            .WithName("CreateLink")
            .Produces<CreateLinkResponse>()
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound)
            .ProducesProblem(StatusCodes.Status409Conflict);
}
