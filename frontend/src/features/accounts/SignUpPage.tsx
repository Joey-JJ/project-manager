import { useForm } from 'react-hook-form'
import { Link, useLocation } from 'react-router'
import { applyApiError } from '@/shared/forms/applyApiError'
import { FormField } from '@/shared/forms/FormField'
import { Button } from '@/shared/ui/button'
import { useSignUp, type SignUpRequest } from './api/useSignUp'
import { AccountFormLayout } from './components/AccountFormLayout'

export function SignUpPage() {
  const { search } = useLocation()
  const signUp = useSignUp()
  const form = useForm<SignUpRequest>({
    defaultValues: { fullName: '', username: '', email: '', password: '' },
  })
  const { errors } = form.formState

  const submit = form.handleSubmit((request) =>
    signUp.mutate(request, { onError: (error) => applyApiError(form, error) }),
  )

  return (
    <AccountFormLayout
      title="Create an account"
      footer={
        <>
          Already have an account?{' '}
          <Link to={`/login${search}`} className="text-foreground underline underline-offset-4">
            Log in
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
          label="Full name"
          autoComplete="name"
          error={errors.fullName?.message}
          {...form.register('fullName', { required: 'Enter your full name.' })}
        />
        <FormField
          label="Username"
          autoComplete="username"
          autoCapitalize="none"
          hint="Letters, digits, dots, hyphens and underscores."
          error={errors.username?.message}
          {...form.register('username', { required: 'Enter a username.' })}
        />
        <FormField
          label="Email address"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...form.register('email', { required: 'Enter your email address.' })}
        />
        <FormField
          label="Password"
          type="password"
          autoComplete="new-password"
          hint="At least 12 characters."
          error={errors.password?.message}
          {...form.register('password', {
            required: 'Enter a password.',
            minLength: { value: 12, message: 'Use at least 12 characters.' },
          })}
        />
        <Button type="submit" size="lg" disabled={signUp.isPending}>
          Create account
        </Button>
      </form>
    </AccountFormLayout>
  )
}
