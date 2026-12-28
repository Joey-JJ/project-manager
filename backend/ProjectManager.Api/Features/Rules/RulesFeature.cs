using ProjectManager.Api.Features.Rules.ChangeRule;
using ProjectManager.Api.Features.Rules.CreateRule;
using ProjectManager.Api.Features.Rules.DeleteRule;
using ProjectManager.Api.Features.Rules.GetRules;

namespace ProjectManager.Api.Features.Rules;

public static class RulesFeature
{
    public static void AddRulesFeature(this IServiceCollection services)
    {
        services.AddScoped<CreateRuleHandler>();
        services.AddScoped<GetRulesHandler>();
        services.AddScoped<ChangeRuleHandler>();
        services.AddScoped<DeleteRuleHandler>();
    }

    public static void MapRulesFeature(this IEndpointRouteBuilder app)
    {
        app.MapCreateRule();
        app.MapGetRules();
        app.MapChangeRule();
        app.MapDeleteRule();
    }
}
