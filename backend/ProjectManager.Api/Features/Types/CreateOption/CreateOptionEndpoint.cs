using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Types.CreateOption;

public static class CreateOptionEndpoint
{
    public static void MapCreateOption(this IEndpointRouteBuilder app) =>
        app.MapPost("/api/workspaces/{workspaceId:guid}/types/{typeId:guid}/properties/{propertyId:guid}/options", async (
                Guid workspaceId,
                Guid typeId,
                Guid propertyId,
                CreateOptionRequest request,
                CreateOptionHandler handler,
                CancellationToken ct) =>
            {
                var command = new CreateOptionCommand(workspaceId, typeId, propertyId, request.Name);
                var result = await handler.Handle(command, ct);
                return result.ToHttpResult();
            })
            .WithName("CreateOption")
            .RequireModeller()
            .Produces<CreateOptionResponse>()
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound)
            .ProducesProblem(StatusCodes.Status409Conflict);
}
