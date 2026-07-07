'use client';

import { useActionState } from 'react';
import { login } from '../actions';
import {
  SubmitButton,
  StatusMessage,
  inputClasses,
  labelClasses,
} from '../form-controls';

export function LoginForm() {
  const [state, formAction, pending] = useActionState(login, null);

  return (
    <form action={formAction} className="grid gap-4">
      <label className={labelClasses}>
        Password
        <input
          required
          type="password"
          name="password"
          autoComplete="current-password"
          className={inputClasses}
        />
      </label>
      <StatusMessage state={state} />
      <SubmitButton pending={pending} pendingLabel="Signing in…">
        Sign in
      </SubmitButton>
    </form>
  );
}
