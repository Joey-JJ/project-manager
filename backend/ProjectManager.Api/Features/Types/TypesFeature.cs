using ProjectManager.Api.Features.Types.CreateOption;
using ProjectManager.Api.Features.Types.CreateProperty;
using ProjectManager.Api.Features.Types.CreateType;
using ProjectManager.Api.Features.Types.DeleteOption;
using ProjectManager.Api.Features.Types.DeleteProperty;
using ProjectManager.Api.Features.Types.DeleteType;
using ProjectManager.Api.Features.Types.GetOptionLosses;
using ProjectManager.Api.Features.Types.GetPropertyLosses;
using ProjectManager.Api.Features.Types.GetType;
using ProjectManager.Api.Features.Types.GetTypeLosses;
using ProjectManager.Api.Features.Types.GetTypes;
using ProjectManager.Api.Features.Types.RenameOption;
using ProjectManager.Api.Features.Types.RenameProperty;
using ProjectManager.Api.Features.Types.RenameType;
using ProjectManager.Api.Features.Types.ReorderOptions;

namespace ProjectManager.Api.Features.Types;

public static class TypesFeature
{
    public static void AddTypesFeature(this IServiceCollection services)
    {
        services.AddScoped<CreateTypeHandler>();
        services.AddScoped<GetTypesHandler>();
        services.AddScoped<GetTypeHandler>();
        services.AddScoped<RenameTypeHandler>();
        services.AddScoped<CreatePropertyHandler>();
        services.AddScoped<RenamePropertyHandler>();
        services.AddScoped<CreateOptionHandler>();
        services.AddScoped<RenameOptionHandler>();
        services.AddScoped<ReorderOptionsHandler>();
        services.AddScoped<GetTypeLossesHandler>();
        services.AddScoped<DeleteTypeHandler>();
        services.AddScoped<GetPropertyLossesHandler>();
        services.AddScoped<DeletePropertyHandler>();
        services.AddScoped<GetOptionLossesHandler>();
        services.AddScoped<DeleteOptionHandler>();
    }

    public static void MapTypesFeature(this IEndpointRouteBuilder app)
    {
        app.MapCreateType();
        app.MapGetTypes();
        app.MapGetType();
        app.MapRenameType();
        app.MapCreateProperty();
        app.MapRenameProperty();
        app.MapCreateOption();
        app.MapRenameOption();
        app.MapReorderOptions();
        app.MapGetTypeLosses();
        app.MapDeleteType();
        app.MapGetPropertyLosses();
        app.MapDeleteProperty();
        app.MapGetOptionLosses();
        app.MapDeleteOption();
    }
}
