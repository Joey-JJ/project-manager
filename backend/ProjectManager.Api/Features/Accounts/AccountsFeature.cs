using ProjectManager.Api.Features.Accounts.GetCurrentUser;
using ProjectManager.Api.Features.Accounts.LogIn;
using ProjectManager.Api.Features.Accounts.LogOut;
using ProjectManager.Api.Features.Accounts.SignUp;

namespace ProjectManager.Api.Features.Accounts;

public static class AccountsFeature
{
    public static void AddAccountsFeature(this IServiceCollection services)
    {
        services.AddScoped<SignUpHandler>();
        services.AddScoped<LogInHandler>();
        services.AddScoped<LogOutHandler>();
        services.AddScoped<GetCurrentUserHandler>();
    }

    public static void MapAccountsFeature(this IEndpointRouteBuilder app)
    {
        app.MapSignUp();
        app.MapLogIn();
        app.MapLogOut();
        app.MapGetCurrentUser();
    }
}
