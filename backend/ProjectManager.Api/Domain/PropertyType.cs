namespace ProjectManager.Api.Domain;

/// <summary>The kind of value a property holds.</summary>
public enum PropertyType
{
    Text,
    LongText,
    Number,
    Date,
    YesNo,

    /// <summary>One of the options a modeller defines for the property.</summary>
    Choice,

    /// <summary>A member of the workspace.</summary>
    Person,
}
