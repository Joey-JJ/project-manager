using System.Security.Claims;
using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Members.GetMembers;

public static class GetMembersEndpoint
{
    public static void MapGetMembers(this IEndpointRouteBuilder app) =>
        app.MapGet("/api/workspaces/{workspaceId:guid}/members", async (
                Guid workspaceId,
                ClaimsPrincipal principal,
                GetMembersHandler handler,
                CancellationToken ct) =>
            {
                var result = await handler.Handle(new GetMembersQuery(workspaceId, principal.GetUserId()), ct);
                return result.ToHttpResult();
            })
            .WithName("GetMembers")
            .Produces<GetMembersResponse>()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);
}
