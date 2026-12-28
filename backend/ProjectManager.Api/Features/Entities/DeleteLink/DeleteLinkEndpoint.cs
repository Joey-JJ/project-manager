using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Entities.DeleteLink;

public static class DeleteLinkEndpoint
{
    public static void MapDeleteLink(this IEndpointRouteBuilder app) =>
        app.MapDelete("/api/workspaces/{workspaceId:guid}/links/{linkId:guid}", async (
                Guid workspaceId,
                Guid linkId,
                DeleteLinkHandler handler,
                CancellationToken ct) =>
            {
                var result = await handler.Handle(new DeleteLinkCommand(workspaceId, linkId), ct);
                return result.ToHttpResult();
            })
            .WithName("DeleteLink")
            .Produces(StatusCodes.Status204NoContent)
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);
}
