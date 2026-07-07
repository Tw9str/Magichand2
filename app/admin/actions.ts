'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import {
  checkPassword,
  createSession,
  destroySession,
  requireAdmin,
} from '@/lib/auth';
import { contentDefinitions } from '@/lib/content';
import { prisma } from '@/lib/db';
import { localeLabels, locales, rootLocalePath, toLocale } from '@/lib/locales';

export type ActionState = { ok: boolean; message: string } | null;

// --- Auth ------------------------------------------------------------------

export async function login(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const password = formData.get('password');
  if (typeof password !== 'string' || !checkPassword(password)) {
    return { ok: false, message: 'Incorrect password.' };
  }
  await createSession();
  redirect('/admin');
}

export async function logout() {
  await destroySession();
  redirect('/admin/login');
}

// --- Site settings ---------------------------------------------------------

const settingsSchema = z.object({
  businessName: z.string().trim().min(1, 'Business name is required'),
  tagline: z.string().trim().min(1, 'Tagline is required'),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9]{7,15}$/, 'Phone must be digits, e.g. +15550147622'),
  phoneDisplay: z.string().trim().min(1, 'Display phone is required'),
  whatsappNumber: z
    .string()
    .trim()
    .regex(/^[0-9]{7,15}$/, 'WhatsApp number must be digits only'),
  whatsappText: z.string().trim().min(1, 'WhatsApp message is required'),
  email: z.string().trim().email('Enter a valid email'),
  hours: z.string().trim().min(1, 'Hours are required'),
  serviceArea: z.string().trim().min(1, 'Service area is required'),
});

const partialSettingsSchema = settingsSchema.partial();

export async function saveSettings(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();

  // Settings are edited one group (tab) at a time, so only validate and
  // persist the fields present in this submission.
  const provided = Object.fromEntries(
    [...formData.entries()].filter(([key]) => key in settingsSchema.shape),
  );
  const parsed = partialSettingsSchema.safeParse(provided);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0].message };
  }

  await prisma.siteSettings.upsert({
    where: { id: 1 },
    create: { id: 1, ...parsed.data },
    update: parsed.data,
  });

  revalidatePath('/');
  return { ok: true, message: 'Settings saved.' };
}

// --- Content entries -------------------------------------------------------

export async function saveContent(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();
  const locale = toLocale(formData.get('locale'));

  const updates = contentDefinitions.flatMap((definition) => {
    const value = formData.get(definition.key);
    if (typeof value !== 'string') {
      return [];
    }
    const trimmed = value.trim();
    if (trimmed.length === 0) {
      return [];
    }
    return [
      prisma.contentEntry.upsert({
        where: { locale_key: { locale, key: definition.key } },
        create: {
          locale,
          key: definition.key,
          kind: definition.kind,
          label: definition.label,
          section: definition.section,
          value: trimmed,
        },
        update: { value: trimmed },
      }),
    ];
  });

  await prisma.$transaction(updates);
  for (const currentLocale of locales) {
    revalidatePath(rootLocalePath(currentLocale));
    revalidatePath(rootLocalePath(currentLocale, '/terms'));
    revalidatePath(rootLocalePath(currentLocale, '/privacy'));
  }
  return { ok: true, message: `${localeLabels[locale]} content saved.` };
}

// --- Reviews ---------------------------------------------------------------

export async function createInvite(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();

  const customer = String(formData.get('customer') ?? '').trim();
  await prisma.reviewInvite.create({ data: { customer } });

  revalidatePath('/admin/reviews', 'layout');
  return { ok: true, message: 'Invite link created.' };
}

export async function deleteInvite(formData: FormData) {
  await requireAdmin();

  const token = String(formData.get('token') ?? '');
  // deleteMany so a repeat submission (double-click, stale tab) is a no-op
  // instead of a crash when the record is already gone.
  await prisma.reviewInvite.deleteMany({ where: { token } });
  revalidatePath('/admin/reviews', 'layout');
}

const statusSchema = z.enum(['PENDING', 'PUBLISHED', 'REJECTED']);

export async function setReviewStatus(formData: FormData) {
  await requireAdmin();

  const id = String(formData.get('id') ?? '');
  const status = statusSchema.parse(formData.get('status'));

  await prisma.review.updateMany({ where: { id }, data: { status } });

  revalidatePath('/');
  revalidatePath('/admin/reviews', 'layout');
}

export async function deleteReview(formData: FormData) {
  await requireAdmin();

  const id = String(formData.get('id') ?? '');
  await prisma.review.deleteMany({ where: { id } });

  revalidatePath('/');
  revalidatePath('/admin/reviews', 'layout');
}

const manualReviewSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  role: z.string().trim(),
  rating: z.coerce.number().int().min(1).max(5),
  quote: z.string().trim().min(10, 'Review text is too short'),
});

export async function addManualReview(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();

  const parsed = manualReviewSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0].message };
  }

  await prisma.review.create({
    data: { ...parsed.data, status: 'PUBLISHED' },
  });

  revalidatePath('/');
  revalidatePath('/admin/reviews', 'layout');
  return { ok: true, message: 'Review added and published.' };
}
