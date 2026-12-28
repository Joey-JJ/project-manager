# Project Manager

This repository contains a project called "project manager" (working title). We're building an information modelling platform where any business can define its own types, properties and relationships, then run its work on top of that model. Project management is the first use we want to prove, but nothing about a specific industry or use case should be built in.

The key differentiator is that the model knows what's missing: rules describe what complete information looks like, and the system shows the gaps.

See [docs/project-goal.md](docs/project-goal.md) for the full goal, audience and principles.

See [docs/mvp.md](docs/mvp.md) for what the first version (V1) contains, what's out of scope and when it's done.

## Domain language

[docs/glossary.md](docs/glossary.md) defines the terms of this project, and is binding for everyone working on it, including every agent:

- Use the terms exactly as defined, in code, screens, docs, issues, commits and conversation.
- Don't introduce synonyms or give a term a second meaning.
- If a term is missing or doesn't fit, discuss it with the user and update the glossary before using a new one.
- When handing work to another agent, tell it to read the glossary first.

The full glossary is loaded here:

@docs/glossary.md

## Issues

The V1 work is tracked in [GitHub issues](https://github.com/Joey-JJ/project-manager/issues) under the "V1" milestone. Issues describe functionality only; technical details are worked out when an issue is picked up.

When you pick up an issue, keep it up to date:

- Check its dependencies first, and assign it when work starts.
- Tick off acceptance criteria once they're met and verified.
- Record important decisions and scope changes in the issue. If the V1 scope changes, update `docs/mvp.md` too.
- Close it only when all acceptance criteria are met.

## Stack

We'll use a client-server architecture. React front-end (TypeScript) with an ASP.NET api and a PostgreSQL database. See [README.md](README.md) for how to run it.

## Coding standards

Read the relevant file before writing or reviewing code, and follow it:

- Back end: [backend/CODING_STANDARDS.md](backend/CODING_STANDARDS.md)
- Front end: [frontend/CODING_STANDARDS.md](frontend/CODING_STANDARDS.md)

If a standard doesn't work in practice, discuss it and update the file instead of quietly deviating from it.

The compiler, linters and GitHub Actions check part of these standards. Fix what they report; don't switch a rule off to get code through.

Commits are small, with one logical change each and a short message in the imperative ("Add type list").

## Pull requests

`main` is protected: every change goes through a pull request, and its checks must pass before it can be merged.

- Start a branch from an up-to-date `main`, named after the change, such as `feature/create-type` or `fix/login-error`.
- Keep a pull request to one issue or one logical change, and link the issue it belongs to.
- Commit, then have a new `pr-reviewer` subagent review the change before creating the pull request. Give it the goal and any deliberate choices, but not your own verdict. Fix what it finds, and tell the user about anything you leave as it is. A hook blocks `gh pr create` for code that hasn't been reviewed.
- Show changes that are visible on screen in the description, using the [before-and-after](https://github.com/vercel-labs/before-and-after) skill and made-up data. Take the "before" screenshots when you start. The `screenshots` check fails without them, unless the description has a line "No visible change: <reason>".
- If a check fails, fix the cause. Don't weaken or skip the check.
- If `main` has moved on, update the branch before merging.
