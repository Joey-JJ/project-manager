import { QueryClientProvider } from '@tanstack/react-query'
import { createBrowserRouter, Outlet } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { RequireLogin } from '@/features/accounts/components/RequireLogin'
import { VisitorOnly } from '@/features/accounts/components/VisitorOnly'
import { LogInPage } from '@/features/accounts/LogInPage'
import { SignUpPage } from '@/features/accounts/SignUpPage'
import { BoardPage } from '@/features/entities/BoardPage'
import { CreateEntityPage } from '@/features/entities/CreateEntityPage'
import { EditEntityPage } from '@/features/entities/EditEntityPage'
import { EntitiesPage } from '@/features/entities/EntitiesPage'
import { EntityPage } from '@/features/entities/EntityPage'
import { WhatsMissingPage } from '@/features/gaps/WhatsMissingPage'
import { MembersPage } from '@/features/members/MembersPage'
import { RelationshipsPage } from '@/features/relationships/RelationshipsPage'
import { RulesPage } from '@/features/rules/RulesPage'
import { OptionsPage } from '@/features/types/OptionsPage'
import { TypePage } from '@/features/types/TypePage'
import { TypesPage } from '@/features/types/TypesPage'
import { RequireMember } from '@/features/workspaces/components/RequireMember'
import { RequireModeller } from '@/features/workspaces/components/RequireModeller'
import { CreateWorkspacePage } from '@/features/workspaces/CreateWorkspacePage'
import { WorkspacePage } from '@/features/workspaces/WorkspacePage'
import { WorkspacesPage } from '@/features/workspaces/WorkspacesPage'
import { PageLayout } from '@/shared/components/PageLayout'
import { AppLayout } from './AppLayout'
import { NotFoundPage } from './NotFoundPage'
import { queryClient } from './queryClient'
import { WorkspaceLayout } from './WorkspaceLayout'

const router = createBrowserRouter([
  {
    element: <VisitorOnly />,
    children: [
      { path: '/login', element: <LogInPage /> },
      { path: '/signup', element: <SignUpPage /> },
    ],
  },
  {
    element: <RequireLogin />,
    children: [
      {
        element: <AppLayout />,
        children: [
          {
            element: (
              <PageLayout>
                <Outlet />
              </PageLayout>
            ),
            children: [
              { path: '/', element: <WorkspacesPage /> },
              { path: '/workspaces/new', element: <CreateWorkspacePage /> },
              { path: '*', element: <NotFoundPage /> },
            ],
          },
          {
            path: '/workspaces/:workspaceId',
            element: <RequireMember />,
            children: [
              {
                element: <WorkspaceLayout />,
                children: [
                  { index: true, element: <WorkspacePage /> },
                  { path: 'whats-missing', element: <WhatsMissingPage /> },
                  { path: 'types/:typeId', element: <EntitiesPage /> },
                  { path: 'types/:typeId/board', element: <BoardPage /> },
                  { path: 'types/:typeId/entities/new', element: <CreateEntityPage /> },
                  { path: 'types/:typeId/entities/:entityId', element: <EntityPage /> },
                  { path: 'types/:typeId/entities/:entityId/edit', element: <EditEntityPage /> },
                  {
                    path: 'settings',
                    element: <RequireModeller />,
                    children: [
                      { path: 'members', element: <MembersPage /> },
                      { path: 'types', element: <TypesPage /> },
                      { path: 'types/:typeId', element: <TypePage /> },
                      {
                        path: 'types/:typeId/properties/:propertyId/options',
                        element: <OptionsPage />,
                      },
                      { path: 'relationships', element: <RelationshipsPage /> },
                      { path: 'rules', element: <RulesPage /> },
                      { path: '*', element: <NotFoundPage /> },
                    ],
                  },
                  { path: '*', element: <NotFoundPage /> },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
])

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
}
