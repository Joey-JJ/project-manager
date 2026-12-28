using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Accounts.LogOut;

public static class LogOutEndpoint
{
    public static void MapLogOut(this IEndpointRouteBuilder app) =>
        app.MapDelete("/api/sessions/current", async (LogOutHandler handler) =>
            {
                var result = await handler.Handle();
                return result.ToHttpResult();
            })
            .WithName("LogOut")
            .Produces(StatusCodes.Status204NoContent)
            .ProducesProblem(StatusCodes.Status401Unauthorized);
}
