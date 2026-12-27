using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Accounts.LogIn;

public static class LogInEndpoint
{
    public static void MapLogIn(this IEndpointRouteBuilder app) =>
        app.MapPost("/api/sessions", async (LogInRequest request, LogInHandler handler) =>
            {
                var result = await handler.Handle(new LogInCommand(request.UsernameOrEmail, request.Password));
                return result.ToHttpResult();
            })
            .WithName("LogIn")
            .AllowAnonymous()
            .Produces(StatusCodes.Status204NoContent)
            .ProducesValidationProblem();
}
