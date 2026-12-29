# Front-end coding standards

React with TypeScript, built with Vite. The back end has [its own standards](../backend/CODING_STANDARDS.md).

The code in this document shows the pattern to follow. `features/workspaces` is a small working example.

## Structure

Code is grouped by feature, using the same feature names as the back end.

```
src/
  features/
    types/
      api/           query and mutation hooks
      components/    components used only by this feature
      TypesPage.tsx
  shared/
    api/             API client and generated types
    ui/              base components (shadcn/ui)
    components/      other components that several features use
    forms/           form fields and their errors
    workspace/       the current workspace and its members
    model/           hooks for the workspace's model that several features use
    lib/             small helpers
  App.tsx            providers and routes
  WorkspaceNavigation.tsx   entries in the sidebar of a workspace
```

- Use the terms from [the glossary](../docs/glossary.md).
- Features don't import from each other.
- Import shared code through the alias (`@/shared/...`), and files within the same feature through a relative path.
- Code moves to `shared/` only when a second feature needs it.
- Nothing may be specific to one industry or use case. Screens are built from the workspace's model.

## Server data

We use TanStack Query for everything that comes from the API. Components never call `fetch` or the API client themselves; they use a hook from the feature's `api/` folder, or from `shared/` when several features need it.

```ts
// shared/model/useTypes.ts
export function useTypes(workspaceId: string) {
  return useQuery({
    queryKey: ['workspaces', workspaceId, 'types'],
    queryFn: () => api.get<GetTypesResponse>(`/workspaces/${workspaceId}/types`),
  })
}
```

```ts
// features/types/api/useCreateType.ts
export function useCreateType(workspaceId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: CreateTypeRequest) =>
      api.post<CreateTypeResponse>(`/workspaces/${workspaceId}/types`, request),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'types'] }),
  })
}
```

- One hook per file: `useQuery` for a back-end query, `useMutation` for a command.
- Query keys follow the API route, from general to specific.
- After a mutation, invalidate everything it affects. Adding a rule also changes "What's missing", for example.
- Don't load data in `useEffect`.

## API client and types

- All requests go through the client in `shared/api/`. It adds the `/api` prefix and turns `ProblemDetails` responses into one error type.
- Request and response types are generated from the back end's OpenAPI description. Never write them by hand or edit the generated file.
- When the API changes, regenerate the types and commit them together with the change.

The generator, `openapi-typescript`, doesn't support TypeScript 7 yet, so don't install it as a dependency. This script runs it separately with its own TypeScript 5. The back end has to be running:

```sh
npm run generate-api
```

## State

| State | Where |
|---|---|
| Server data | TanStack Query |
| Filters, selected view, open item | The URL, so URLs can be shared and the back button works |
| Everything else | React state, as close as possible to where it's used |

- We don't use a global state library.
- Don't copy server data into React state, except as the starting values of a form.
- Calculate values while rendering instead of storing them.

## Components

- Function components with named exports, one main component per file.
- Pages load the data; smaller components get it through props.
- Every page handles loading, errors and "nothing here yet". `LoadStatus` shows the first two for one query, and `QueriesStatus` for several.
- Split a component when it does more than one job.

## Routing and forms

- Routes use React Router and are defined in one place.
- Everything in a workspace lives under `/workspaces/:workspaceId`. Add those routes as children of `WorkspaceLayout` in `App.tsx`, and their sidebar entries to `WorkspaceNavigation.tsx`.
- Pages inside a workspace get its ID, name and the current user's role from `useCurrentWorkspace()`. Hide what a contributor can't do with `role === 'modeller'`; the back end does the real check.
- Settings live under `/workspaces/:workspaceId/settings`. Add those routes as children of `RequireModeller`.
- Forms use React Hook Form. The API's field errors appear next to the fields they belong to.
- The back end always has the final say on validation. Front-end checks only give faster feedback.

## Styling

- Use Tailwind CSS. Don't add CSS files, apart from the global one with the theme.
- Add base components with `npx shadcn@latest add <name>`. They go into `shared/ui/`.
- Use those instead of building your own button, input or dialog.
- Colours and spacing come from the theme, with no one-off values.
- Everything works with a keyboard, and every input has a label.
- Drag and drop uses `@dnd-kit/react`, because it also works with a keyboard and a screen reader. See `features/entities/components/Board.tsx`.

## Code style

- Components: `PascalCase.tsx`. Hooks: `useThing.ts`. Other files: `camelCase.ts`. Files in `shared/ui/` keep the names shadcn/ui gives them.
- No `any`. Use `unknown` and check the value.
- Don't silence the compiler or linter without a comment explaining why.
- `npm run lint` and `npm run build` pass before every commit.
- Comments explain why, not what.

## Testing

We add automated tests after the MVP. Until then, check each acceptance criterion by hand in the running app before ticking it off in the issue.
