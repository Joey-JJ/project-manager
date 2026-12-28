using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Features.Accounts;
using ProjectManager.Api.Features.Health;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddOpenApi();
builder.Services.AddProblemDetails();
builder.Services.AddValidation();
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("Database")));
builder.Services.AddAuth(builder.Environment);

builder.Services.AddAccountsFeature();
builder.Services.AddHealthFeature();

var app = builder.Build();

app.UseExceptionHandler();
app.UseStatusCodePages();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi().AllowAnonymous();
}
else
{
    // In development the front end reaches the API over http through the Vite proxy
    app.UseHttpsRedirection();
}

app.UseAuthentication();
app.UseAuthorization();
app.UseWorkspaceAccess();

app.MapAccountsFeature();
app.MapHealthFeature();

app.Run();
