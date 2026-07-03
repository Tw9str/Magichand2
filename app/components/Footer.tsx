import Image from 'next/image';
import Link from 'next/link';
import { getSettings } from '@/lib/content';

export async function Footer() {
  const settings = await getSettings();
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-1 mx-auto flex max-w-295 flex-col gap-4 px-[clamp(18px,4vw,0px)] py-7 text-[#48605b] max-[640px]:px-3.5">
      <div className="flex items-center justify-between gap-4.5 text-[0.92rem] font-[850] max-[640px]:flex-col max-[640px]:items-start">
        <Link
          className="flex min-w-max items-center gap-2.75 transition hover:text-green-deep"
          href="#home"
          aria-label={`${settings.businessName} home`}
        >
          <Image src="/logo.svg" alt="" width={44} height={44} />
        </Link>
        <nav className="flex gap-4.5" aria-label="Legal pages">
          <Link className="transition hover:text-green-deep" href="/terms">
            Terms
          </Link>
          <Link className="transition hover:text-green-deep" href="/privacy">
            Privacy
          </Link>
        </nav>
      </div>
      <p className="border-t border-[rgba(18,33,31,0.08)] pt-4 text-[0.82rem] font-bold text-[#6a7d78]">
        &copy; {year} {settings.businessName} {settings.tagline}. All rights
        reserved.
      </p>
    </footer>
  );
}
