using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Types.CreateProperty;

public record CreatePropertyRequest(
    [Required(ErrorMessage = "Enter a name.")]
    [MaxLength(Property.NameMaxLength, ErrorMessage = "Use at most {1} characters.")]
    string Name,

    // Without this, a request that leaves it out would create a text property
    [property: JsonRequired]
    PropertyType PropertyType);

public record CreatePropertyCommand(Guid WorkspaceId, Guid TypeId, string Name, PropertyType PropertyType);

public record CreatePropertyResponse(Guid Id);
