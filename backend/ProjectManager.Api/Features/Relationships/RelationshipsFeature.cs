using ProjectManager.Api.Features.Relationships.CreateRelationship;
using ProjectManager.Api.Features.Relationships.GetRelationships;
using ProjectManager.Api.Features.Relationships.RenameRelationship;

namespace ProjectManager.Api.Features.Relationships;

public static class RelationshipsFeature
{
    public static void AddRelationshipsFeature(this IServiceCollection services)
    {
        services.AddScoped<CreateRelationshipHandler>();
        services.AddScoped<GetRelationshipsHandler>();
        services.AddScoped<RenameRelationshipHandler>();
    }

    public static void MapRelationshipsFeature(this IEndpointRouteBuilder app)
    {
        app.MapCreateRelationship();
        app.MapGetRelationships();
        app.MapRenameRelationship();
    }
}
