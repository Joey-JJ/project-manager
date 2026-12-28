namespace ProjectManager.Api.Domain;

/// <summary>What a member can do in a workspace.</summary>
public enum MemberRole
{
    /// <summary>Can work with the data, but can't change the model or manage members.</summary>
    Contributor,

    /// <summary>Can also change the model and manage members.</summary>
    Modeller,
}
