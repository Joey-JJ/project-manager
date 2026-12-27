using ProjectManager.Api.Features.Health.GetHealth;

namespace ProjectManager.Api.Features.Health;

public static class HealthFeature
{
    public static void AddHealthFeature(this IServiceCollection services) =>
        services.AddScoped<GetHealthHandler>();

    public static void MapHealthFeature(this IEndpointRouteBuilder app) =>
        app.MapGetHealth();
}
