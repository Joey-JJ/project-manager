# Glossary

The words we use for the concepts in this app. Use them the same way in code, docs, issues and conversation. If a term is missing or doesn't fit, discuss it and update this file first.

The examples come from a construction firm, but none of them are built into the app.

## At a glance

| In the model, defined by modellers | In the data, entered by members |
|---|---|
| Entity type: *Permit* | Entity: the permit for the north bridge |
| Property: *Expiry date* | Value: *1 March 2027* |
| Relationship: *Phase* requires *Permit* | Link: Foundation requires the north bridge permit |
| Rule: every *Phase* must have at least one *Permit* | Gap: Foundation has no permit |

Gaps are the exception: the app works them out, and nobody enters them.

## People and workspaces

### User

Anyone with an account. This is not a role. Someone who isn't logged in is a visitor.

### Full name

How a user is shown to other people, such as "Sam de Vries". It doesn't have to be unique. Don't shorten it to "name", because that belongs to entities.

### Username

The unique text a user can log in with, instead of their email address. It never contains an @.

### Workspace

The home of one business: its model, its data and its members. Workspaces are fully separated from each other. Never call it a "project", because that's a type a business might define itself.

### Member

A user who belongs to a workspace. A user can be a member of several workspaces, with a different role in each.

### Modeller

The role of a member who can change the model and manage members, and can also work with the data.

### Contributor

The role of a member who can work with the data, but can't change the model or manage members.

## The model

### Model

All the entity types, properties, relationships and rules in a workspace. It describes what information a business works with, but contains none of that information itself. Each workspace has exactly one. Don't use "model" for data classes in code, such as `PermitModel`.

### Entity type (or type)

A kind of thing the business works with, such as *Permit*. "Type" on its own always means entity type.

### Property

Something the business wants to know about an entity type, such as *Expiry date*. It applies to every entity of that type. A "field" is only the input for a property on a screen.

### Property type

The kind of value a property holds: text, long text, number, date, yes/no, choice or person. Always written in full, never shortened to "type".

### Option

One of the choices a modeller defines for a choice property, such as *Approved*. On a board, each option is a column.

### Relationship

A named connection between two entity types, such as *Phase* requires *Permit*. It says which entities can be linked, not which ones are. Both sides can be the same type, such as *Phase* follows *Phase*. Don't use "relation".

### Source and target

The two sides of a relationship, in the direction its name reads. In *Phase* requires *Permit*, *Phase* is the source and *Permit* is the target. The entities in a link have the same sides. On screen, show the names of the types instead.

### Inverse name

How a relationship reads from the target's side, such as "is required by". Optional. Without one, the target's side shows the original sentence, such as "Phase requires this permit".

### Rule

A statement of what complete information looks like for one entity type. Rules report gaps and never block saving. There are three kinds:

- **Required property:** every *Permit* must have an *Expiry date*
- **Required relationship:** every *Phase* must have at least one *Subcontractor*
- **Required relationship with a condition:** every *Phase* must have at least one *Permit* where *Status* is *Approved*

A rule about a relationship can apply to either side of it.

### Condition

The part of a rule that says which linked entities count, such as "where *Status* is *Approved*". It compares one property of the linked entity with a value. It doesn't say when the rule applies.

## The data

### Data

Everything members enter based on the model.

### Entity

One instance of an entity type, such as the permit for the north bridge. It always belongs to exactly one type. On screen, use the name of the type instead: "New permit", not "New entity". In code, `Entity` only means this, not any object stored in the database.

### Name

The text that identifies an entity to people, such as "Foundation". Every entity has one. It's built in and isn't a property, so modellers can't delete it. It doesn't have to be unique, but it's the only information that is required to save.

### Value

What an entity has filled in for a property. It always fits the property type. A choice property's value is exactly one of its options.

### No value

The entity has nothing filled in for a property. This is always allowed, and only a gap if a rule requires the property. "No" and 0 are values. Text with only spaces counts as no value.

### Link

A connection between two entities, based on a relationship. Two entities can be linked only once per relationship in the same direction. An entity can have any number of links. For a web address, say "URL".

### Losses

Everything that is deleted along with a part of the model, such as the values of a property and the rules that use it. The app works them out when a modeller is about to delete that part. Mostly a word for the code: on screen, say what is deleted.

## What's missing

### Gap

One place where an entity doesn't meet a rule. It always belongs to one entity and one rule. The app works gaps out from the model and the data, so nobody creates or closes them. A gap isn't an error: don't call it "invalid" or a "violation".

### Complete

An entity without gaps.

### What's missing

The overview of all gaps in a workspace.

## Not the same as

- **Validation** checks input, such as whether a date property gets a date, and does block saving. A **rule** never does.
- **Status** is not a term of the app. It's a name a modeller might give to a choice property, so nothing may assume it exists.
