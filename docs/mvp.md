# V1 scope

What the first version contains, and when it's done. See [project-goal.md](project-goal.md) for the overall goal and [glossary.md](glossary.md) for the terms.

## What V1 proves

Three very different businesses can each model their work on the same platform, without code changes, and see what's missing in their information. Nothing specific to these businesses may appear in the code.

| Business           | Types and relationships                                                                | Gaps V1 must show                                                   |
| ------------------ | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Software team      | _Sprint_ contains _Story_; _Bug_ affects _Story_                                       | A story without acceptance criteria; a bug not linked to a story    |
| Construction firm  | _Project_ has _Phases_; _Phase_ requires _Permit_; _Subcontractor_ carries out _Phase_ | A phase without a subcontractor; a phase without an approved permit |
| Recruitment agency | _Client_ has _Vacancies_; _Candidate_ applies to _Vacancy_                             | A vacancy without candidates; a candidate without a contact detail  |

## What's in V1

### Workspaces and members

- Users log in with an account and can create workspaces. Each workspace has its own model and data, separate from the others.
- There are two roles: a **modeller** can change the model, a **contributor** can only work with the data. Whoever creates a workspace is its modeller.
- Modellers add members by email address and can change their role. The person must already have an account. A workspace always keeps at least one modeller.

### Modelling

- New workspaces start empty.
- Modellers manage types, properties, relationships and rules through settings screens.
- Property types: text, long text, number, date, yes/no, choice and person (a workspace member).
- Relationships are named and connect two types, or a type to itself. An optional inverse name says how the relationship reads from the other side.
- Everything can be added, renamed or deleted, also when there's already data. Rules can be changed, and the options of a choice property can be put in another order. Deleting shows a warning with what will be lost.

### Rules

Rules read like sentences and come in three kinds:

1. **Required property:** every _Story_ must have _Acceptance criteria_
2. **Required relationship:** every _Phase_ must have at least one _Subcontractor_
3. **Required relationship with a condition:** every _Phase_ must have at least one _Permit_ where _Status_ is _Approved_

A condition says which one value a choice or yes/no property of the linked entity must have. Other property types and other comparisons aren't in V1.

Rules report gaps and never block saving. Values must still fit their property type, so a date property only accepts dates.

### Working with data

All screens are generated from the model:

- **List** per type, with sorting and filtering
- **Form** to create and edit entities. Every entity has a built-in name, the only information that's required to save.
- **Detail page** showing the entity's properties, its gaps, and linked entities in both directions
- **Board** for any type with a choice property, with cards that can be dragged between columns
- **"What's missing" overview** of all gaps in the workspace, grouped by type and linking to each entity

## Done when

V1 is live online, and all of this works there:

1. A modeller can build each of the three setups from an empty workspace, using only the UI.
2. A second person can join as a contributor and work with the data, but not change the model.
3. Every gap in the table above shows up in "What's missing", and disappears once it's fixed.
4. Each setup has a working board.
5. Someone who hasn't seen the app before can build one of the setups without help.

## Not in V1

- **Modelling:** visual model diagram or editor, templates, AI-assisted setup, converting property types, model versioning
- **Rules:** conditions on when a rule applies, rules across several relationships
- **Properties:** files, formulas, currencies
- **Screens:** saved views, timeline, calendar, page builder, mobile app
- **Members:** email invitations, permissions beyond the two roles
- **Other:** automations, integrations, import, billing

The first candidates after V1 are the model diagram and AI-assisted setup.
