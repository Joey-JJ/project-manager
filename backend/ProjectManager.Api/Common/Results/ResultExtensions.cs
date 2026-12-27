namespace ProjectManager.Api.Common.Results;

public static class ResultExtensions
{
    public static IResult ToHttpResult<T>(this Result<T> result) =>
        result.Match(value => TypedResults.Ok(value), ToProblem);

    private static IResult ToProblem(Error error) =>
        TypedResults.Problem(detail: error.Message, statusCode: error.Kind switch
        {
            ErrorKind.Validation => StatusCodes.Status400BadRequest,
            ErrorKind.Forbidden => StatusCodes.Status403Forbidden,
            ErrorKind.NotFound => StatusCodes.Status404NotFound,
            ErrorKind.Conflict => StatusCodes.Status409Conflict,
            _ => throw new ArgumentOutOfRangeException(nameof(error), error.Kind, "Unknown error kind"),
        });
}
