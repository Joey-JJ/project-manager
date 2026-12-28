using System.Globalization;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Domain;

/// <summary>
/// What an entity has filled in for a property. It only exists when something is filled in: an entity with no value
/// for a property has no <see cref="Value"/> for it.
/// </summary>
/// <remarks>
/// Each property type has its own column, so the database can compare values. Exactly one of them is filled in.
/// Outside the domain and the database, every value is a text: see <see cref="Parse"/> and <see cref="ToText"/>.
/// </remarks>
public class Value
{
    public const int TextMaxLength = 500;
    public const int LongTextMaxLength = 10_000;
    public const int NumberMaxDecimals = 10;

    /// <summary>With the decimals, this stays within what a <see cref="decimal"/> can hold exactly.</summary>
    public const int NumberMaxWholeDigits = 18;

    private const string DateFormat = "yyyy-MM-dd";
    private const string Yes = "yes";
    private const string No = "no";

    // The lowest number with more than NumberMaxWholeDigits digits
    private const decimal NumberLimit = 1_000_000_000_000_000_000m;

    private static readonly string NumberFormat = "0." + new string('#', NumberMaxDecimals);

    private Value(Guid propertyId) => PropertyId = propertyId;

    public Guid EntityId { get; private set; }
    public Guid PropertyId { get; private set; }

    /// <summary>For a text or long text property.</summary>
    public string? Text { get; private set; }

    public decimal? Number { get; private set; }
    public DateOnly? Date { get; private set; }

    /// <summary>For a yes/no property: true is yes.</summary>
    public bool? YesNo { get; private set; }

    /// <summary>For a choice property.</summary>
    public Guid? OptionId { get; private set; }

    /// <summary>For a person property: the member's user ID.</summary>
    public Guid? UserId { get; private set; }

    /// <summary>
    /// Reads a value, if it fits the property type. A number is written like "-12.5", a date like "2027-03-01", yes/no
    /// as "yes" or "no", a choice as the ID of the option and a person as the user ID of the member.
    /// </summary>
    /// <param name="property">The property the value is for, with its options.</param>
    /// <param name="text">The value. Can't be empty, because that's no value.</param>
    /// <param name="memberIds">The user IDs of the members of the workspace.</param>
    public static Result<Value> Parse(Property property, string text, IReadOnlySet<Guid> memberIds)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(text);
        text = text.Trim();

        return property.PropertyType switch
        {
            PropertyType.Text => ParseText(property, text),
            PropertyType.LongText => ParseLongText(property, text),
            PropertyType.Number => ParseNumber(property, text),
            PropertyType.Date => ParseDate(property, text),
            PropertyType.YesNo => ParseYesNo(property, text),
            PropertyType.Choice => ParseChoice(property, text),
            PropertyType.Person => ParsePerson(property, text, memberIds),
            _ => throw new ArgumentOutOfRangeException(nameof(property), property.PropertyType, "Unknown property type"),
        };
    }

    /// <summary>The value in the form that <see cref="Parse"/> reads.</summary>
    public string ToText() =>
        Text
        ?? Number?.ToString(NumberFormat, CultureInfo.InvariantCulture)
        ?? Date?.ToString(DateFormat, CultureInfo.InvariantCulture)
        ?? (YesNo is { } yes ? yes ? Yes : No : null)
        ?? OptionId?.ToString()
        ?? UserId?.ToString()
        ?? throw new InvalidOperationException("Nothing is filled in.");

    internal void ReplaceWith(Value other)
    {
        if (other.PropertyId != PropertyId)
            throw new ArgumentException("Must be a value for the same property.", nameof(other));

        Text = other.Text;
        Number = other.Number;
        Date = other.Date;
        YesNo = other.YesNo;
        OptionId = other.OptionId;
        UserId = other.UserId;
    }

    private static Result<Value> ParseText(Property property, string text)
    {
        if (text.Length > TextMaxLength)
            return Error.Validation($"Use at most {TextMaxLength} characters.");

        return text.AsSpan().ContainsAny('\r', '\n')
            ? Error.Validation("Use a single line.")
            : new Value(property.Id) { Text = text };
    }

    private static Result<Value> ParseLongText(Property property, string text) =>
        text.Length > LongTextMaxLength
            ? Error.Validation($"Use at most {LongTextMaxLength} characters.")
            : new Value(property.Id) { Text = text };

    private static Result<Value> ParseNumber(Property property, string text)
    {
        const NumberStyles styles = NumberStyles.AllowLeadingSign | NumberStyles.AllowDecimalPoint;

        if (!decimal.TryParse(text, styles, CultureInfo.InvariantCulture, out var number))
            return Error.Validation("Enter a number, such as 1250.5.");

        return Math.Abs(number) >= NumberLimit || decimal.Round(number, NumberMaxDecimals) != number
            ? Error.Validation($"Use at most {NumberMaxWholeDigits} digits before and {NumberMaxDecimals} after the decimal point.")
            : new Value(property.Id) { Number = number };
    }

    private static Result<Value> ParseDate(Property property, string text) =>
        DateOnly.TryParseExact(text, DateFormat, CultureInfo.InvariantCulture, DateTimeStyles.None, out var date)
            ? new Value(property.Id) { Date = date }
            : Error.Validation("Enter a date.");

    private static Result<Value> ParseYesNo(Property property, string text) =>
        text is Yes or No
            ? new Value(property.Id) { YesNo = text == Yes }
            : Error.Validation("Choose yes or no.");

    private static Result<Value> ParseChoice(Property property, string text) =>
        Guid.TryParse(text, out var optionId) && property.Options.Any(o => o.Id == optionId)
            ? new Value(property.Id) { OptionId = optionId }
            : Error.Validation("Choose one of the options.");

    private static Result<Value> ParsePerson(Property property, string text, IReadOnlySet<Guid> memberIds) =>
        Guid.TryParse(text, out var userId) && memberIds.Contains(userId)
            ? new Value(property.Id) { UserId = userId }
            : Error.Validation("Choose a member of this workspace.");
}
