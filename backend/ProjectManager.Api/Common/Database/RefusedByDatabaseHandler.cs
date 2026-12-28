using Microsoft.AspNetCore.Diagnostics;
using Microsoft.EntityFrameworkCore;
using Npgsql;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Common.Database;

/// <summary>
/// Answers when the database refuses something that no handler can check for in advance. Any other exception is a bug
/// or an outage, and stays a 500.
/// </summary>
public class RefusedByDatabaseHandler(ILogger<RefusedByDatabaseHandler> logger) : IExceptionHandler
{
    public async ValueTask<bool> TryHandleAsync(HttpContext context, Exception exception, CancellationToken ct)
    {
        if (ToError(exception) is not { } error)
            return false;

        // A mistake in our own code can look the same, and EF Core doesn't log all of them itself
        logger.LogWarning(exception, "The database refused a change or a query");
        await error.ToProblem().ExecuteAsync(context);
        return true;
    }

    private static Error? ToError(Exception exception) => exception switch
    {
        // What had to be changed is already gone
        DbUpdateConcurrencyException => SimultaneousChange(),
        DbUpdateException { InnerException: PostgresException postgres } => ToError(postgres),
        // EF Core wraps errors that can go away by trying again, such as a deadlock
        InvalidOperationException { InnerException: DbUpdateException or PostgresException } =>
            ToError(exception.InnerException),
        PostgresException postgres => ToError(postgres),
        _ => null,
    };

    private static Error? ToError(PostgresException exception) => exception.SqlState switch
    {
        // It was added, or what it refers to was deleted, after the handler checked that
        PostgresErrorCodes.UniqueViolation or PostgresErrorCodes.ForeignKeyViolation => SimultaneousChange(),
        // Two changes waited for each other, so the database cancelled one of them
        PostgresErrorCodes.DeadlockDetected => SimultaneousChange(),
        // PostgreSQL can't store the NUL character, which JSON does allow
        PostgresErrorCodes.CharacterNotInRepertoire =>
            Error.Validation("The text contains a character that can't be saved."),
        _ => null,
    };

    // If someone tries again, the handler sees the other change and can say what's wrong
    private static Error SimultaneousChange() =>
        Error.Conflict("Something else changed at the same moment. Try again.");
}
