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

export async function saveSettings(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();

  const parsed = settingsSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );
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
        where: { key: definition.key },
        create: {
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
  revalidatePath('/');
  return { ok: true, message: 'Content saved.' };
}

// --- Reviews ---------------------------------------------------------------

export async function createInvite(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();

  const customer = String(formData.get('customer') ?? '').trim();
  await prisma.reviewInvite.create({ data: { customer } });

  revalidatePath('/admin/reviews');
  return { ok: true, message: 'Invite link created.' };
}

export async function deleteInvite(formData: FormData) {
  await requireAdmin();

  const token = String(formData.get('token') ?? '');
  await prisma.reviewInvite.delete({ where: { token } });
  revalidatePath('/admin/reviews');
}

const statusSchema = z.enum(['PENDING', 'PUBLISHED', 'REJECTED']);

export async function setReviewStatus(formData: FormData) {
  await requireAdmin();

  const id = String(formData.get('id') ?? '');
  const status = statusSchema.parse(formData.get('status'));

  await prisma.review.update({ where: { id }, data: { status } });

  revalidatePath('/');
  revalidatePath('/admin/reviews');
}

export async function deleteReview(formData: FormData) {
  await requireAdmin();

  const id = String(formData.get('id') ?? '');
  await prisma.review.delete({ where: { id } });

  revalidatePath('/');
  revalidatePath('/admin/reviews');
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
  revalidatePath('/admin/reviews');
  return { ok: true, message: 'Review added and published.' };
}
