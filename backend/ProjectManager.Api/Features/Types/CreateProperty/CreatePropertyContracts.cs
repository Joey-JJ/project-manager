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
    // JSON can combine several names into a value that doesn't exist, such as "choice, number"
    [EnumDataType(typeof(PropertyType), ErrorMessage = "Choose a property type.")]
    PropertyType PropertyType);

public record CreatePropertyCommand(Guid WorkspaceId, Guid TypeId, string Name, PropertyType PropertyType);

public record CreatePropertyResponse(Guid Id);
