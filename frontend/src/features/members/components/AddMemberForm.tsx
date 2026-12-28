import { useId } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { applyApiError } from '@/shared/forms/applyApiError'
import { FormField } from '@/shared/forms/FormField'
import { Button } from '@/shared/ui/button'
import { Label } from '@/shared/ui/label'
import { useAddMember, type AddMemberRequest } from '../api/useAddMember'
import { RoleSelect } from './RoleSelect'

export function AddMemberForm({ workspaceId }: { workspaceId: string }) {
  const roleId = useId()
  const addMember = useAddMember(workspaceId)
  const form = useForm<AddMemberRequest>({ defaultValues: { email: '', role: 'contributor' } })
  const { errors } = form.formState

  const submit = form.handleSubmit((request) =>
    addMember.mutate(request, {
      onSuccess: () => form.reset(),
      onError: (error) => applyApiError(form, error),
    }),
  )

  return (
    <form
      noValidate
      className="flex max-w-sm flex-col gap-4"
      onSubmit={(event) => void submit(event)}
    >
      {errors.root && (
        <p role="alert" className="text-sm text-destructive">
          {errors.root.message}
        </p>
      )}
      <FormField
        label="Email address"
        type="email"
        autoComplete="off"
        hint="They need to have an account already."
        error={errors.email?.message}
        {...form.register('email', { required: 'Enter an email address.' })}
      />
      <div className="flex flex-col gap-2">
        <Label htmlFor={roleId}>Role</Label>
        <Controller
          control={form.control}
          name="role"
          render={({ field }) => (
            <RoleSelect id={roleId} value={field.value} onChange={field.onChange} />
          )}
        />
      </div>
      <Button type="submit" size="lg" className="self-start" disabled={addMember.isPending}>
        Add member
      </Button>
    </form>
  )
}
