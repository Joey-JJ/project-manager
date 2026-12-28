import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router'
import { applyApiError } from '@/shared/forms/applyApiError'
import { FormField } from '@/shared/forms/FormField'
import { cn } from '@/shared/lib/utils'
import { Button, buttonVariants } from '@/shared/ui/button'
import { useCreateWorkspace, type CreateWorkspaceRequest } from './api/useCreateWorkspace'

export function CreateWorkspacePage() {
  const navigate = useNavigate()
  const createWorkspace = useCreateWorkspace()
  const form = useForm<CreateWorkspaceRequest>({ defaultValues: { name: '' } })
  const { errors } = form.formState

  const submit = form.handleSubmit((request) =>
    createWorkspace.mutate(request, {
      onSuccess: ({ id }) => void navigate(`/workspaces/${id}`),
      onError: (error) => applyApiError(form, error),
    }),
  )

  return (
    <div className="flex max-w-sm flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">New workspace</h1>
        <p className="mt-2 text-muted-foreground">
          A workspace is the home of one business, separate from all others. It starts empty, and
          you'll be its modeller.
        </p>
      </div>
      <form noValidate className="flex flex-col gap-4" onSubmit={(event) => void submit(event)}>
        {errors.root && (
          <p role="alert" className="text-sm text-destructive">
            {errors.root.message}
          </p>
        )}
        <FormField
          label="Name"
          autoComplete="organization"
          error={errors.name?.message}
          {...form.register('name', {
            validate: (name) => name.trim() !== '' || 'Enter a name.',
          })}
        />
        <div className="flex gap-2">
          <Button type="submit" size="lg" disabled={createWorkspace.isPending}>
            Create workspace
          </Button>
          <Link to="/" className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}>
            Cancel
          </Link>
        </div>
      </form>
    </div>
  )
}
