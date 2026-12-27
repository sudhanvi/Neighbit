import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile, toAuthErrorResponse } from '@/lib/auth-utils';
import { z } from 'zod';

const visitorSchema = z.object({
  visitorName: z.string().trim().min(2).max(100),
  flatNumber: z.string().trim().min(1).max(30),
  vehicleNumber: z.string().trim().max(20).optional(),
}).strict();

export async function POST(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile();
    if (profile.role !== 'security' && profile.role !== 'admin') {
      return NextResponse.json({ error: 'Security or admin access required' }, { status: 403 });
    }

    const parsed = visitorSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid visitor details', details: parsed.error.flatten() }, { status: 400 });
    }

    const residentSnapshot = await adminDb.collection('users')
      .where('societyId', '==', profile.societyId)
      .where('flatNumber', '==', parsed.data.flatNumber)
      .where('role', '==', 'resident')
      .limit(1).get();

    if (residentSnapshot.empty) {
      return NextResponse.json({ error: 'No resident found for this flat in your society' }, { status: 404 });
    }

    const visitorRef = adminDb.collection('societies').doc(profile.societyId).collection('visitors').doc();
    const residentId = residentSnapshot.docs[0].id;
    const batch = adminDb.batch();
    batch.create(visitorRef, {
      ...parsed.data,
      societyId: profile.societyId,
      residentUserId: residentId,
      createdBy: profile.id,
      checkInTime: new Date().toISOString(),
      status: 'Pending',
    });
    batch.create(adminDb.collection('users').doc(residentId).collection('notifications').doc(), {
      message: `${parsed.data.visitorName} is at the gate waiting for your approval.`,
      href: '/dashboard',
      isRead: false,
      createdAt: new Date().toISOString(),
    });
    await batch.commit();

    return NextResponse.json({ message: 'Visitor pending approval', id: visitorRef.id }, { status: 201 });
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to check in visitor' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const profile = await verifyAuthAndGetProfile();
    if (!['admin', 'security', 'resident'].includes(profile.role)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
    const collectionRef = adminDb.collection('societies').doc(profile.societyId).collection('visitors');
    const query = profile.role === 'resident'
      ? collectionRef.where('residentUserId', '==', profile.id)
      : collectionRef;
    const snapshot = await query.orderBy('checkInTime', 'desc').limit(100).get();
    return NextResponse.json(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to fetch visitors' }, { status: 500 });
  }
}
