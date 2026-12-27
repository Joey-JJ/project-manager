using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Accounts.SignUp;

public static class SignUpEndpoint
{
    public static void MapSignUp(this IEndpointRouteBuilder app) =>
        app.MapPost("/api/accounts", async (SignUpRequest request, SignUpHandler handler) =>
            {
                var command = new SignUpCommand(request.FullName, request.Username, request.Email, request.Password);
                var result = await handler.Handle(command);
                return result.ToHttpResult();
            })
            .WithName("SignUp")
            .AllowAnonymous()
            .Produces(StatusCodes.Status204NoContent)
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status409Conflict);
}
