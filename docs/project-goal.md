# Project Manager: project goal

*"Project Manager" is a working title.*

## The goal

Build a platform where any business can model its own information, then run its work on top of that model.

Modellers define their own **types** (such as *Permit* or *Candidate*), the **properties** those types have, and the **relationships** between them. Nothing about a specific industry is built in. Project management is the first use we want to prove, but the same platform should work as a CRM or something else entirely, purely through configuration.

## The problem

Most business software comes with a fixed idea of how work is organised, so businesses adapt to the tool. Flexible tools like Notion and Airtable solve that, but they give few guarantees: they store what you enter and rarely tell you what you forgot.

## What makes it different

**The model knows what's missing.** Relationships are named and can carry rules, such as "every *Phase* needs at least one approved *Permit*". The system uses those rules to show where information is incomplete.

The main inspiration is Relatics, which takes a similar model-first approach to information in construction and infrastructure projects.

## Who it's for

Businesses whose work doesn't fit a standard tool. Within a business, we expect two roles:

- **Modellers** set up the types, properties, relationships and rules.
- **Contributors** do their daily work in the resulting system.

We use three very different businesses to check that the platform is generic enough:

| Business | Example types |
|---|---|
| Software team | Story, Bug, Sprint |
| Construction firm | Project, Phase, Permit, Subcontractor |
| Recruitment or marketing agency | Client, Vacancy, Candidate, Campaign |

## Principles

- **Configuration, not code.** Fitting a new business should never require a code change.
- **Usable as soon as it's modelled.** Lists, forms and detail pages are generated from the model.
- **Show gaps, don't block work.** Real work is often incomplete, so missing information is reported and doesn't prevent saving. Only an entity's name is required.

## Why we're building it

This is a learning project for now. We want to learn about domain and architecture design, the UX of highly configurable software, React/TypeScript and ASP.NET, building with AI, and running a real application. When those compete for time, the modelling engine comes first.

## Success

All three example businesses can be set up on the same platform without changing its code, and each can see what's missing in its own information.

## Still open

- The product name

The scope of the first version is described in [mvp.md](mvp.md).
