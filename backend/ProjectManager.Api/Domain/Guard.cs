using System.Runtime.CompilerServices;

namespace ProjectManager.Api.Domain;

/// <summary>Checks for domain types. A failure is a bug, because requests are validated before they get here.</summary>
public static class Guard
{
    /// <summary>Returns the text without surrounding spaces, or throws if it's empty or too long.</summary>
    public static string Text(
        string value, int maxLength, [CallerArgumentExpression(nameof(value))] string? name = null)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(value, name);

        var trimmed = value.Trim();
        return trimmed.Length <= maxLength
            ? trimmed
            : throw new ArgumentException($"Can't be longer than {maxLength} characters.", name);
    }
}
