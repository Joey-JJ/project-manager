using System.Text.Json;
using System.Text.Json.Serialization;
using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Features.Accounts;
using ProjectManager.Api.Features.Entities;
using ProjectManager.Api.Features.Gaps;
using ProjectManager.Api.Features.Health;
using ProjectManager.Api.Features.Members;
using ProjectManager.Api.Features.Relationships;
using ProjectManager.Api.Features.Rules;
using ProjectManager.Api.Features.Types;
using ProjectManager.Api.Features.Workspaces;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddOpenApi();
builder.Services.AddProblemDetails();
builder.Services.AddExceptionHandler<RefusedByDatabaseHandler>();
// By default a request that can't be read is an exception in development, and answers 500 instead of 400
builder.Services.Configure<RouteHandlerOptions>(options => options.ThrowOnBadRequest = false);
builder.Services.AddValidation();
builder.Services.ConfigureHttpJsonOptions(options =>
{
    options.SerializerOptions.Converters.Add(
        new JsonStringEnumConverter(JsonNamingPolicy.CamelCase, allowIntegerValues: false));
    // By default a number can also be sent as text, which the front end's types would then have to allow for
    options.SerializerOptions.NumberHandling = JsonNumberHandling.Strict;
});
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("Database")));
builder.Services.AddAuth(builder.Environment);

builder.Services.AddAccountsFeature();
builder.Services.AddEntitiesFeature();
builder.Services.AddGapsFeature();
builder.Services.AddHealthFeature();
builder.Services.AddMembersFeature();
builder.Services.AddRelationshipsFeature();
builder.Services.AddRulesFeature();
builder.Services.AddTypesFeature();
builder.Services.AddWorkspacesFeature();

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
app.MapEntitiesFeature();
app.MapGapsFeature();
app.MapHealthFeature();
app.MapMembersFeature();
app.MapRelationshipsFeature();
app.MapRulesFeature();
app.MapTypesFeature();
app.MapWorkspacesFeature();

app.Run();
