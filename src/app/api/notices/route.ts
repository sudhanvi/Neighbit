import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile, toAuthErrorResponse } from '@/lib/auth-utils';
import { z } from 'zod';

const noticeSchema = z.object({
  title: z.string().trim().min(3).max(160),
  content: z.string().trim().min(5).max(5000),
}).strict();

export async function POST(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile();
    if (profile.role !== 'admin') return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    const parsed = noticeSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: 'Invalid notice', details: parsed.error.flatten() }, { status: 400 });

    const createdAt = new Date().toISOString();
    const noticeRef = adminDb.collection('notices').doc();
    const residents = await adminDb.collection('users').where('societyId', '==', profile.societyId).get();
    const batch = adminDb.batch();
    batch.create(noticeRef, {
      ...parsed.data,
      author: profile.fullName,
      userId: profile.id,
      societyId: profile.societyId,
      societyName: profile.societyName,
      date: createdAt,
      createdAt,
    });
    residents.docs.forEach((resident) => {
      const notificationRef = adminDb.collection('users').doc(resident.id).collection('notifications').doc();
      batch.create(notificationRef, {
        message: `New notice posted: "${parsed.data.title}"`,
        href: '/notices',
        isRead: false,
        createdAt,
      });
    });
    await batch.commit();
    return NextResponse.json({ message: 'Notice published successfully', id: noticeRef.id }, { status: 201 });
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to publish notice' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const profile = await verifyAuthAndGetProfile();
    const snapshot = await adminDb.collection('notices')
      .where('societyId', '==', profile.societyId)
      .orderBy('createdAt', 'desc').limit(50).get();
    return NextResponse.json(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to fetch notices' }, { status: 500 });
  }
}
