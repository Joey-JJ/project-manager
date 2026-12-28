using System.Security.Claims;
using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Accounts.GetCurrentUser;

public static class GetCurrentUserEndpoint
{
    public static void MapGetCurrentUser(this IEndpointRouteBuilder app) =>
        app.MapGet("/api/accounts/current", async (
                ClaimsPrincipal principal,
                GetCurrentUserHandler handler,
                CancellationToken ct) =>
            {
                var result = await handler.Handle(new GetCurrentUserQuery(principal.GetUserId()), ct);
                return result.ToHttpResult();
            })
            .WithName("GetCurrentUser")
            .Produces<GetCurrentUserResponse>()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);
}
