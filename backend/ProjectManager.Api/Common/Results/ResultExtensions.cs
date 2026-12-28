namespace ProjectManager.Api.Common.Results;

public static class ResultExtensions
{
    public static IResult ToHttpResult<T>(this Result<T> result) =>
        result.Match(value => TypedResults.Ok(value), ToProblem);

    public static IResult ToHttpResult(this Result<Done> result) =>
        result.Match(_ => TypedResults.NoContent(), ToProblem);

    public static IResult ToProblem(this Error error) =>
        TypedResults.Problem(
            detail: error.Message,
            statusCode: error.Kind switch
            {
                ErrorKind.Validation => StatusCodes.Status400BadRequest,
                ErrorKind.Forbidden => StatusCodes.Status403Forbidden,
                ErrorKind.NotFound => StatusCodes.Status404NotFound,
                ErrorKind.Conflict => StatusCodes.Status409Conflict,
                _ => throw new ArgumentOutOfRangeException(nameof(error), error.Kind, "Unknown error kind"),
            },
            extensions: ToFieldErrors(error));

    // The same shape as .NET's built-in validation, so the front end handles both alike
    private static Dictionary<string, object?>? ToFieldErrors(Error error) =>
        error.Field is null
            ? null
            : new() { ["errors"] = new Dictionary<string, string[]> { [error.Field] = [error.Message] } };
}
