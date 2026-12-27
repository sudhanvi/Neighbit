import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile, toAuthErrorResponse } from '@/lib/auth-utils';
import { z } from 'zod';

const ticketSchema = z.object({
  subject: z.string().trim().min(3).max(160),
  message: z.string().trim().min(10).max(5000),
}).strict();

export async function POST(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile();
    const parsed = ticketSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid support request', details: parsed.error.flatten() }, { status: 400 });
    }

    const ticketRef = adminDb.collection('supportTickets').doc();
    await ticketRef.create({
      userId: profile.id,
      societyId: profile.societyId,
      userFullName: profile.fullName,
      userFlatNumber: profile.flatNumber,
      subject: parsed.data.subject,
      message: parsed.data.message,
      status: 'Open',
      createdAt: new Date().toISOString(),
    });
    return NextResponse.json({ message: 'Support ticket created successfully', id: ticketRef.id }, { status: 201 });
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to create support ticket' }, { status: 500 });
  }
}
