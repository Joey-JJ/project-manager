using System.Diagnostics.CodeAnalysis;

namespace ProjectManager.Api.Common.Results;

/// <summary>The outcome of a use case: a value, or a failure we expect.</summary>
public sealed class Result<T>
{
    private readonly T? _value;
    private readonly Error? _error;

    private Result(T value) => _value = value;

    private Result(Error error) => _error = error;

    public static implicit operator Result<T>(T value) => new(value);

    public static implicit operator Result<T>(Error error) => new(error);

    // _value is always set when there is no error
    public TOut Match<TOut>(Func<T, TOut> onSuccess, Func<Error, TOut> onError) =>
        _error is null ? onSuccess(_value!) : onError(_error);

    /// <summary>For code that has to stop after a failure, but doesn't need the value.</summary>
    public bool HasFailed([NotNullWhen(true)] out Error? error)
    {
        error = _error;
        return error is not null;
    }
}
