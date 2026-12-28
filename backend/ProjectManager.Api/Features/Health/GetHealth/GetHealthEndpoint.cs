using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Health.GetHealth;

public static class GetHealthEndpoint
{
    public static void MapGetHealth(this IEndpointRouteBuilder app) =>
        app.MapGet("/api/health", async (GetHealthHandler handler, CancellationToken ct) =>
            {
                var result = await handler.Handle(ct);
                return result.ToHttpResult();
            })
            .WithName("GetHealth")
            .AllowAnonymous()
            .Produces<GetHealthResponse>();
}
