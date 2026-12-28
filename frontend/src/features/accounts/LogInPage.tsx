import { useForm } from 'react-hook-form'
import { Link, useLocation } from 'react-router'
import { applyApiError } from '@/shared/forms/applyApiError'
import { FormField } from '@/shared/forms/FormField'
import { Button } from '@/shared/ui/button'
import { useLogIn, type LogInRequest } from './api/useLogIn'
import { AccountFormLayout } from './components/AccountFormLayout'

export function LogInPage() {
  const { search } = useLocation()
  const logIn = useLogIn()
  const form = useForm<LogInRequest>({ defaultValues: { usernameOrEmail: '', password: '' } })
  const { errors } = form.formState

  const submit = form.handleSubmit((request) =>
    logIn.mutate(request, { onError: (error) => applyApiError(form, error) }),
  )

  return (
    <AccountFormLayout
      title="Log in"
      footer={
        <>
          No account yet?{' '}
          <Link to={`/signup${search}`} className="text-foreground underline underline-offset-4">
            Create an account
          </Link>
        </>
      }
    >
      <form noValidate className="flex flex-col gap-4" onSubmit={(event) => void submit(event)}>
        {errors.root && (
          <p role="alert" className="text-sm text-destructive">
            {errors.root.message}
          </p>
        )}
        <FormField
          label="Username or email address"
          autoComplete="username"
          autoCapitalize="none"
          error={errors.usernameOrEmail?.message}
          {...form.register('usernameOrEmail', {
            required: 'Enter your username or email address.',
          })}
        />
        <FormField
          label="Password"
          type="password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...form.register('password', { required: 'Enter your password.' })}
        />
        <Button type="submit" size="lg" disabled={logIn.isPending}>
          Log in
        </Button>
      </form>
    </AccountFormLayout>
  )
}
