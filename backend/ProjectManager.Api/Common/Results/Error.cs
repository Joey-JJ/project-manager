namespace ProjectManager.Api.Common.Results;

/// <param name="Kind">What went wrong, which decides the HTTP status.</param>
/// <param name="Message">The message for the user.</param>
/// <param name="Field">The request field the error is about, so the form can show it there.</param>
public record Error(ErrorKind Kind, string Message, string? Field = null)
{
    public static Error Validation(string message, string? field = null) => new(ErrorKind.Validation, message, field);

    public static Error Forbidden(string message) => new(ErrorKind.Forbidden, message);

    public static Error NotFound(string message) => new(ErrorKind.NotFound, message);

    public static Error Conflict(string message, string? field = null) => new(ErrorKind.Conflict, message, field);
}
