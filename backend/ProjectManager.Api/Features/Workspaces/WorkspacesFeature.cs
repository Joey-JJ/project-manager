using ProjectManager.Api.Features.Workspaces.CreateWorkspace;
using ProjectManager.Api.Features.Workspaces.GetWorkspace;
using ProjectManager.Api.Features.Workspaces.GetWorkspaces;

namespace ProjectManager.Api.Features.Workspaces;

public static class WorkspacesFeature
{
    public static void AddWorkspacesFeature(this IServiceCollection services)
    {
        services.AddScoped<CreateWorkspaceHandler>();
        services.AddScoped<GetWorkspacesHandler>();
        services.AddScoped<GetWorkspaceHandler>();
    }

    public static void MapWorkspacesFeature(this IEndpointRouteBuilder app)
    {
        app.MapCreateWorkspace();
        app.MapGetWorkspaces();
        app.MapGetWorkspace();
    }
}
