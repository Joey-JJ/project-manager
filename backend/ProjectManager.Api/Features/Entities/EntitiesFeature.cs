using ProjectManager.Api.Features.Entities.CreateEntity;
using ProjectManager.Api.Features.Entities.CreateLink;
using ProjectManager.Api.Features.Entities.DeleteEntity;
using ProjectManager.Api.Features.Entities.DeleteLink;
using ProjectManager.Api.Features.Entities.GetEntities;
using ProjectManager.Api.Features.Entities.GetEntity;
using ProjectManager.Api.Features.Entities.GetLinks;
using ProjectManager.Api.Features.Entities.UpdateEntity;

namespace ProjectManager.Api.Features.Entities;

public static class EntitiesFeature
{
    public static void AddEntitiesFeature(this IServiceCollection services)
    {
        services.AddScoped<CreateEntityHandler>();
        services.AddScoped<GetEntitiesHandler>();
        services.AddScoped<GetEntityHandler>();
        services.AddScoped<UpdateEntityHandler>();
        services.AddScoped<DeleteEntityHandler>();
        services.AddScoped<CreateLinkHandler>();
        services.AddScoped<GetLinksHandler>();
        services.AddScoped<DeleteLinkHandler>();
    }

    public static void MapEntitiesFeature(this IEndpointRouteBuilder app)
    {
        app.MapCreateEntity();
        app.MapGetEntities();
        app.MapGetEntity();
        app.MapUpdateEntity();
        app.MapDeleteEntity();
        app.MapCreateLink();
        app.MapGetLinks();
        app.MapDeleteLink();
    }
}
