namespace ProjectManager.Api.Common.Database;

public static class Collations
{
    /// <summary>For names that must be unique: "Permit" and "permit" count as the same.</summary>
    public const string CaseInsensitive = "case_insensitive";
}
