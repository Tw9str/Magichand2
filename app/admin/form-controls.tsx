'use client';

import type { ReactNode } from 'react';
import { useActionState } from 'react';
import { CheckCircle2, CircleAlert, LoaderCircle } from 'lucide-react';
import type { ActionState } from './actions';

export const inputClasses =
  'min-h-11 w-full rounded-xl border border-line bg-[#fbfdfc] px-3.5 py-2 font-[650] text-ink outline-none transition-colors duration-160 focus:border-[rgba(56,189,59,0.72)] focus:bg-white focus:shadow-[0_0_0_4px_rgba(56,189,59,0.14)]';

export const labelClasses =
  'grid gap-1.5 text-[0.84rem] font-black text-[#25433e]';

export const cardClasses =
  'rounded-3xl border border-white/90 bg-white/92 p-6 shadow-card max-[640px]:p-4.5';

export function SubmitButton({
  children,
  pending,
  pendingLabel = 'Saving…',
  disabled = false,
}: {
  children: ReactNode;
  pending: boolean;
  pendingLabel?: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="submit"
      disabled={pending || disabled}
      className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border-0 bg-linear-to-br from-green to-green-deep px-6 font-[950] text-white shadow-[0_10px_26px_rgba(20,124,57,0.22)] transition duration-180 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(20,124,57,0.3)] disabled:cursor-default disabled:opacity-60 disabled:hover:translate-y-0"
    >
      {pending && (
        <LoaderCircle size={17} aria-hidden="true" className="animate-spin" />
      )}
      {pending ? pendingLabel : children}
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
      className={`m-0 flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-[0.9rem] font-[850] ${
        state.ok
          ? 'border border-[rgba(56,189,59,0.24)] bg-[#eef9f1] text-green-deep'
          : 'border border-[rgba(220,68,68,0.24)] bg-[#fdf0f0] text-[#b42318]'
      }`}
    >
      {state.ok ? (
        <CheckCircle2 size={17} aria-hidden="true" className="flex-none" />
      ) : (
        <CircleAlert size={17} aria-hidden="true" className="flex-none" />
      )}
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
