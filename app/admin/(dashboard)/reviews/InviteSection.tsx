'use client';

import { useActionState, useState } from 'react';
import { Check, Copy, Link2 } from 'lucide-react';
import { createInvite, deleteInvite } from '../../actions';
import {
  SubmitButton,
  StatusMessage,
  cardClasses,
  inputClasses,
  labelClasses,
} from '../../form-controls';

type Invite = {
  token: string;
  customer: string;
  createdAt: Date;
};

function CopyLinkButton({ token }: { token: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    const url = `${window.location.origin}/review/${token}`;
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-1.5 text-[0.85rem] font-black text-[#25433e] transition-colors hover:bg-surface-strong"
    >
      {copied ? (
        <Check size={14} aria-hidden="true" className="text-green-deep" />
      ) : (
        <Copy size={14} aria-hidden="true" />
      )}
      {copied ? 'Copied!' : 'Copy link'}
    </button>
  );
}

export function InviteSection({ invites }: { invites: Invite[] }) {
  const [state, formAction, pending] = useActionState(createInvite, null);

  return (
    <section className={`${cardClasses} grid gap-4`}>
      <div>
        <h2 className="font-display text-[1.25rem]">Invite a customer</h2>
        <p className="mt-1 text-[0.88rem] font-bold text-ink-soft">
          Each link works once and expires after it is used.
        </p>
      </div>
      <form action={formAction} className="flex flex-wrap items-end gap-3">
        <label className={`${labelClasses} min-w-55 flex-1`}>
          Customer (your note, not shown publicly)
          <input
            type="text"
            name="customer"
            placeholder="e.g. Sarah — office deep clean, June 30"
            className={inputClasses}
          />
        </label>
        <SubmitButton pending={pending}>Create invite link</SubmitButton>
      </form>
      <StatusMessage state={state} />

      {invites.length > 0 && (
        <ul className="grid gap-2">
          {invites.map((invite) => (
            <li
              key={invite.token}
              className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-[#fbfdfc] px-4 py-3"
            >
              <span className="inline-flex h-9.5 w-9.5 flex-none items-center justify-center rounded-xl bg-mint text-green-deep">
                <Link2 size={17} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <strong className="block truncate text-[0.95rem]">
                  {invite.customer || 'Unnamed invite'}
                </strong>
                <small className="font-bold text-ink-soft">
                  /review/{invite.token}
                </small>
              </div>
              <CopyLinkButton token={invite.token} />
              <form action={deleteInvite}>
                <input type="hidden" name="token" value={invite.token} />
                <button
                  type="submit"
                  className="cursor-pointer rounded-full border border-[rgba(220,68,68,0.3)] bg-white px-3.5 py-1.5 text-[0.85rem] font-black text-[#b42318] transition-colors hover:bg-[#fdf0f0]"
                >
                  Revoke
                </button>
              </form>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
