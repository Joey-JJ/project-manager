import { Controller, useForm } from 'react-hook-form'
import { ErrorMessage } from '@/shared/components/ErrorMessage'
import { applyApiError } from '@/shared/forms/applyApiError'
import { FieldLayout } from '@/shared/forms/FieldLayout'
import { FormField } from '@/shared/forms/FormField'
import { Button } from '@/shared/ui/button'
import { useAddMember, type AddMemberRequest } from '../api/useAddMember'
import { RoleSelect } from './RoleSelect'

export function AddMemberForm({ workspaceId }: { workspaceId: string }) {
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
      <ErrorMessage>{errors.root?.message}</ErrorMessage>
      <FormField
        label="Email address"
        type="email"
        autoComplete="off"
        hint="They need to have an account already."
        error={errors.email?.message}
        {...form.register('email', { required: 'Enter an email address.' })}
      />
      <Controller
        control={form.control}
        name="role"
        render={({ field, fieldState }) => (
          <FieldLayout label="Role" error={fieldState.error?.message}>
            {(layoutProps) => (
              <RoleSelect {...layoutProps} value={field.value} onChange={field.onChange} />
            )}
          </FieldLayout>
        )}
      />
      <Button type="submit" size="lg" className="self-start" disabled={addMember.isPending}>
        Add member
      </Button>
    </form>
  )
}
