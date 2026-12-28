using ProjectManager.Api.Features.Gaps.GetGapCount;
using ProjectManager.Api.Features.Gaps.GetGaps;

namespace ProjectManager.Api.Features.Gaps;

public static class GapsFeature
{
    public static void AddGapsFeature(this IServiceCollection services)
    {
        services.AddScoped<GetGapsHandler>();
        services.AddScoped<GetGapCountHandler>();
    }

    public static void MapGapsFeature(this IEndpointRouteBuilder app)
    {
        app.MapGetGaps();
        app.MapGetGapCount();
    }
}
