'use server';

import { z } from 'zod';
import { prisma } from '@/lib/db';

export type SubmitState = { ok: boolean; message: string } | null;

const reviewSchema = z.object({
  token: z.string().min(1),
  name: z.string().trim().min(1, 'Please enter your name').max(80),
  role: z.string().trim().max(120),
  rating: z.coerce.number().int().min(1, 'Please pick a star rating').max(5),
  quote: z
    .string()
    .trim()
    .min(10, 'Please write at least a sentence')
    .max(1000, 'Please keep it under 1000 characters'),
});

export async function submitReview(
  _prev: SubmitState,
  formData: FormData,
): Promise<SubmitState> {
  const parsed = reviewSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0].message };
  }

  const { token, name, role, rating, quote } = parsed.data;

  try {
    await prisma.$transaction(async (tx) => {
      const invite = await tx.reviewInvite.findUnique({ where: { token } });
      if (!invite || invite.usedAt) {
        throw new Error('INVALID_INVITE');
      }

      const review = await tx.review.create({
        data: { name, role, rating, quote },
      });

      await tx.reviewInvite.update({
        where: { token },
        data: { usedAt: new Date(), reviewId: review.id },
      });
    });
  } catch (error) {
    if (error instanceof Error && error.message === 'INVALID_INVITE') {
      return {
        ok: false,
        message:
          'This review link has already been used or is no longer valid.',
      };
    }
    return {
      ok: false,
      message: 'Something went wrong. Please try again in a moment.',
    };
  }

  return {
    ok: true,
    message:
      'Thank you! Your review was submitted and will appear once approved.',
  };
}
