# Project Manager

This repository contains a project called "project manager" (working title). We're building an information modelling platform where any business can define its own types, properties and relationships, then run its work on top of that model. Project management is the first use we want to prove, but nothing about a specific industry or use case should be built in.

The key differentiator is that the model knows what's missing: relationships can carry rules, and the system shows where information is incomplete.

See [docs/project-goal.md](docs/project-goal.md) for the full goal, audience and principles.

See [docs/mvp.md](docs/mvp.md) for what the first version (V1) contains, what's out of scope and when it's done.

## Issues

The V1 work is tracked in [GitHub issues](https://github.com/Joey-JJ/project-manager/issues) under the "V1" milestone. Issues describe functionality only; technical details are worked out when an issue is picked up.

When you pick up an issue, keep it up to date:

- Check its dependencies first, and assign it when work starts.
- Tick off acceptance criteria once they're met and verified.
- Record important decisions and scope changes in the issue. If the V1 scope changes, update `docs/mvp.md` too.
- Close it only when all acceptance criteria are met.

## Stack

We'll use a client-server architecture. React front-end (TypeScript) with an ASP.NET api.
