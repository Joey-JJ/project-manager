using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Types.CreateType;

public static class CreateTypeEndpoint
{
    public static void MapCreateType(this IEndpointRouteBuilder app) =>
        app.MapPost("/api/workspaces/{workspaceId:guid}/types", async (
                Guid workspaceId,
                CreateTypeRequest request,
                CreateTypeHandler handler,
                CancellationToken ct) =>
            {
                var command = new CreateTypeCommand(workspaceId, request.Name);
                var result = await handler.Handle(command, ct);
                return result.ToHttpResult();
            })
            .WithName("CreateType")
            .RequireModeller()
            .Produces<CreateTypeResponse>()
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound)
            .ProducesProblem(StatusCodes.Status409Conflict);
}
