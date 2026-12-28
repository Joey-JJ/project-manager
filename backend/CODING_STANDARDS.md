# Back-end coding standards

ASP.NET Web API on .NET 10, using minimal APIs, EF Core and PostgreSQL. The front end has [its own standards](../frontend/CODING_STANDARDS.md).

The code in this document shows the pattern to follow. `Features/Health` is a small working example.

## Structure

We use vertical slices: code is grouped by use case, not by technical layer.

```
ProjectManager.Api/
  Features/
    Types/
      TypesFeature.cs            registers the feature's handlers and endpoints
      CreateType/
        CreateTypeEndpoint.cs    route and HTTP response
        CreateTypeHandler.cs     the use case
        CreateTypeContracts.cs   request, command and response
      GetTypes/
  Domain/                        shared model and rule logic
  Common/                        results, errors, auth, database setup
  Program.cs                     startup only
```

- One folder per use case, named after what it does: `CreateType`, `GetTypes`, `DeleteProperty`.
- Slices never use code from another slice. A little duplication between slices is fine.
- `Domain/` holds the domain types with their own rules, and logic that several slices need, such as checking a property value or finding what's missing from an entity. It doesn't touch the database or HTTP: the handler loads the data and passes it in. When that's too much data to load, the handler passes in queries instead, so the database does the work. See `Gap.Find`.
- `Common/` holds technical code only, never business logic.
- Nothing may be specific to one industry or use case. That belongs in the workspace's model.

Use the terms from [the glossary](../docs/glossary.md). In C#, write `EntityType` in full, because `Type` clashes with `System.Type`.

## Domain types

Domain types protect their own rules, so an object that exists is always valid.

```csharp
public class EntityType
{
    public const int NameMaxLength = 100;

    public EntityType(Guid workspaceId, string name)
    {
        WorkspaceId = workspaceId;
        Name = Guard.Text(name, NameMaxLength);
    }

    // For EF Core, which fills in the properties right after this
    private EntityType() => Name = null!;

    public Guid Id { get; private set; }
    public Guid WorkspaceId { get; private set; }
    public string Name { get; private set; }

    public void Rename(string name) => Name = Guard.Text(name, NameMaxLength);
}
```

- Create them through a constructor and change them through methods named after what happens. Setters are private.
- Define each limit once, as a constant on the domain type. Requests and the database setup refer to it.
- A broken rule throws, because the request should have been validated already. That makes it a bug.
- Return a `Result` instead when the outcome depends on the workspace's model, such as whether a value fits its property type.
- Rules that need other data, such as a unique name, stay in the handler. Compare with the domain type's value, not with the request's: the domain type may have changed it, for example by removing spaces.
- `User` is an exception. It inherits from ASP.NET Core Identity, which has public setters, checks some rules only when it saves, and sets its own column lengths.

## Commands and queries

Every use case is one of these:

- A **command** changes data. It returns only what the caller needs, such as the new ID.
- A **query** only reads and never changes anything.

Both have their own handler. They share one database.

## Endpoints

An endpoint reads the request, calls its handler and turns the result into an HTTP response. It contains no business logic and no database access.

```csharp
public static class CreateTypeEndpoint
{
    public static void MapCreateType(this IEndpointRouteBuilder app) =>
        app.MapPost("/api/workspaces/{workspaceId:guid}/types", async (
                Guid workspaceId,
                CreateTypeRequest request,
                CreateTypeHandler handler,
                CancellationToken ct) =>
            {
                var command = new CreateTypeCommand(workspaceId, request.Name);
                var result = await handler.Handle(command, ct);
                return result.ToHttpResult();
            })
            .WithName("CreateType")
            .RequireModeller()
            .Produces<CreateTypeResponse>()
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound)
            .ProducesProblem(StatusCodes.Status409Conflict);
}
```

- Routes start with `/api` and use plural nouns.
- Every endpoint requires login by default. Only add `AllowAnonymous()` when a visitor really needs the endpoint.
- Everything in a workspace has a route that starts with `/api/workspaces/{workspaceId:guid}`. Always use that parameter name: `UseWorkspaceAccess` recognises it and answers 404 to anyone who isn't a member of the workspace.
- Add `RequireModeller()` to endpoints that change the model or manage members. It answers 403 to contributors.
- Enums are sent as text in camel case, such as `"modeller"`.
- Give every endpoint a name and declare its responses. The front end's types are generated from this.

## Handlers

Handlers are plain classes, injected straight into the endpoint. We don't use MediatR or a similar library.

```csharp
public class CreateTypeHandler(AppDbContext db)
{
    public async Task<Result<CreateTypeResponse>> Handle(CreateTypeCommand command, CancellationToken ct)
    {
        var type = new EntityType(command.WorkspaceId, command.Name);

        var nameTaken = await db.EntityTypes.AnyAsync(
            t => t.WorkspaceId == type.WorkspaceId && t.Name == type.Name, ct);

        if (nameTaken)
            return Error.Conflict("A type with this name already exists.", nameof(command.Name));

        db.EntityTypes.Add(type);
        await db.SaveChangesAsync(ct);

        return new CreateTypeResponse(type.Id);
    }
}
```

## Data access

- Each table has its own setup in `Common/Database/Configurations/`, which is picked up automatically.
- Names that must be unique have a unique index and the collation `Collations.CaseInsensitive`, so "Permit" and "permit" count as the same. Queries on them need nothing extra.
- Handlers use `AppDbContext` directly. We don't add repositories.
- Queries use `AsNoTracking()` and select straight into a response object.
- Never return a database class from the API.
- Add migrations with `dotnet ef migrations add <Name> --project ProjectManager.Api -o Common/Database/Migrations` (run `dotnet tool restore` once first), followed by `dotnet format`, because the generated code doesn't follow our style.
- Always filter workspace data by workspace, so data can't leak between workspaces. This also goes for IDs in the rest of the route or in the request: being a member of the workspace in the route says nothing about those.

## Errors

- Handlers return `Result<T>` for failures we expect. Exceptions are for bugs and outages.
- `Result<T>` and `Error` are our own small classes in `Common/`. Handlers don't know about HTTP status codes.
- `ToHttpResult()` is the only place that turns errors into responses, always as `ProblemDetails`:

| Error | Status |
|---|---|
| Validation | 400 |
| Forbidden | 403 |
| Not found | 404 |
| Conflict | 409 |

- A request that can't be read, such as one with malformed JSON or an unknown enum value, gets a 400 before it reaches the handler.
- `RefusedByDatabaseHandler` answers when the database refuses a change that a handler can't check for in advance: a 409 when another request changed the same thing at the same moment, and a 400 for text with a NUL character. It also logs a warning, because a mistake in our own code can look the same. So handlers still check whether a name is taken, for a clear message, but don't catch exceptions of the database. Endpoints don't declare these responses, because they can happen everywhere.
- For any other exception, one global exception handler logs it and returns a generic 500. Don't catch exceptions just to log them.
- **A gap is not an error.** If a rule isn't met, the save still succeeds and the gap shows up under "What's missing".

## Validation

| What | Where |
|---|---|
| Rules of a domain type, such as required fields and lengths | The domain type itself. Attributes on the request repeat them with a clear message per field, using the same constants |
| Checks that need data, such as a unique name | The handler |
| Values of an entity's properties | Shared code in `Domain/` |

```csharp
public record CreateTypeRequest(
    [Required(ErrorMessage = "Enter a name.")]
    [MaxLength(EntityType.NameMaxLength, ErrorMessage = "Use at most {1} characters.")]
    string Name);
```

Put `[property: JsonRequired]` on an enum or ID that has to be sent. `[Required]` doesn't notice that it's missing, because it then has its default value.

## Code style

- Nullable reference types stay on. Don't silence warnings with `!` without a comment explaining why it's safe.
- Warnings are treated as errors.
- Async methods take a `CancellationToken` and pass it on.
- Use records for requests, commands, queries and responses.
- One public type per file, except in a slice's `Contracts` file.
- Comments explain why, not what.
- `dotnet build` and `dotnet format --verify-no-changes` pass before every commit.

## Testing

We add automated tests after the MVP. Until then, check each acceptance criterion by hand in the running app before ticking it off in the issue.
