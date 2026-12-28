using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Common.Auth;

/// <summary>Decides who can use the endpoints of a workspace, based on the user's role in it.</summary>
public static class WorkspaceAccess
{
    private const string RouteParameter = "workspaceId";

    /// <summary>
    /// Only lets members use an endpoint with <c>{workspaceId}</c> in its route. This happens for all of them, so
    /// an endpoint can't forget it. It runs before the request is read, so nothing else can answer first.
    /// </summary>
    public static void UseWorkspaceAccess(this IApplicationBuilder app) =>
        app.Use(async (HttpContext context, RequestDelegate next) =>
        {
            var error = await CheckAccess(context);
            if (error is null)
                await next(context);
            else
                await error.ToProblem().ExecuteAsync(context);
        });

    /// <summary>Only lets modellers use this endpoint. Its route must contain <c>{workspaceId}</c>.</summary>
    public static RouteHandlerBuilder RequireModeller(this RouteHandlerBuilder endpoint) =>
        endpoint
            .WithMetadata(new RequireModellerMetadata())
            .ProducesProblem(StatusCodes.Status403Forbidden);

    private static async Task<Error?> CheckAccess(HttpContext context)
    {
        var modellersOnly = context.GetEndpoint()?.Metadata.GetMetadata<RequireModellerMetadata>() is not null;

        if (!context.Request.RouteValues.TryGetValue(RouteParameter, out var value))
        {
            return modellersOnly
                ? throw new InvalidOperationException($"This endpoint has no {{{RouteParameter}}} in its route.")
                : null;
        }

        var role = Guid.TryParse(value?.ToString(), out var workspaceId)
            ? await FindRole(context, workspaceId)
            : null;

        // The same answer whether the workspace exists or not, so nobody can find out which ones do
        if (role is null)
            return Error.NotFound("This workspace doesn't exist, or you're not a member of it.");

        return modellersOnly && role != MemberRole.Modeller
            ? Error.Forbidden("Only a modeller can do this.")
            : null;
    }

    private static async Task<MemberRole?> FindRole(HttpContext context, Guid workspaceId)
    {
        var userId = context.User.GetUserId();

        return await context.RequestServices.GetRequiredService<AppDbContext>().Members
            .Where(m => m.WorkspaceId == workspaceId && m.UserId == userId)
            .Select(m => (MemberRole?)m.Role)
            .SingleOrDefaultAsync(context.RequestAborted);
    }
}
