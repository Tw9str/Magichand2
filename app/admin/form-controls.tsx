'use client';

import type { ReactNode } from 'react';
import { useActionState } from 'react';
import type { ActionState } from './actions';

export const inputClasses =
  'min-h-11 w-full rounded-xl border border-line bg-white px-3.5 py-2 font-[650] text-ink outline-none focus:border-[rgba(56,189,59,0.72)] focus:shadow-[0_0_0_4px_rgba(56,189,59,0.14)]';

export const labelClasses =
  'grid gap-1.5 text-[0.84rem] font-black text-[#25433e]';

export function SubmitButton({
  children,
  pending,
}: {
  children: ReactNode;
  pending: boolean;
}) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border-0 bg-linear-to-br from-green to-green-deep px-6 font-[950] text-white transition duration-180 hover:-translate-y-0.5 disabled:cursor-default disabled:opacity-60 disabled:hover:translate-y-0"
    >
      {pending ? 'Saving…' : children}
    </button>
  );
}

export function StatusMessage({ state }: { state: ActionState }) {
  if (!state) {
    return null;
  }
  return (
    <p
      role="status"
      className={`m-0 rounded-xl px-3.5 py-2.5 text-[0.9rem] font-[850] ${
        state.ok
          ? 'border border-[rgba(56,189,59,0.24)] bg-[#eef9f1] text-green-deep'
          : 'border border-[rgba(220,68,68,0.24)] bg-[#fdf0f0] text-[#b42318]'
      }`}
    >
      {state.message}
    </p>
  );
}

/** Small wrapper so admin forms share pending/status handling. */
export function ActionForm({
  action,
  children,
  className,
  submitLabel,
}: {
  action: (prev: ActionState, formData: FormData) => Promise<ActionState>;
  children: ReactNode;
  className?: string;
  submitLabel: string;
}) {
  const [state, formAction, pending] = useActionState(action, null);

  return (
    <form action={formAction} className={className ?? 'grid gap-4'}>
      {children}
      <StatusMessage state={state} />
      <div>
        <SubmitButton pending={pending}>{submitLabel}</SubmitButton>
      </div>
    </form>
  );
}
