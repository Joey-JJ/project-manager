using ProjectManager.Api.Features.Members.AddMember;
using ProjectManager.Api.Features.Members.ChangeMemberRole;
using ProjectManager.Api.Features.Members.GetMembers;

namespace ProjectManager.Api.Features.Members;

public static class MembersFeature
{
    public static void AddMembersFeature(this IServiceCollection services)
    {
        services.AddScoped<AddMemberHandler>();
        services.AddScoped<ChangeMemberRoleHandler>();
        services.AddScoped<GetMembersHandler>();
    }

    public static void MapMembersFeature(this IEndpointRouteBuilder app)
    {
        app.MapAddMember();
        app.MapChangeMemberRole();
        app.MapGetMembers();
    }
}
