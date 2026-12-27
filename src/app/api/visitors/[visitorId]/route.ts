import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile, toAuthErrorResponse } from '@/lib/auth-utils';
import { z } from 'zod';

const visitorUpdateSchema = z.object({ status: z.enum(['Approved', 'Denied', 'Checked-out']) }).strict();
type RouteContext = { params: Promise<{ visitorId: string }> };

export async function PATCH(request: Request, { params }: RouteContext) {
  try {
    const profile = await verifyAuthAndGetProfile();
    const { visitorId } = await params;
    const parsed = visitorUpdateSchema.safeParse(await request.json());
    if (!visitorId || !parsed.success) {
      return NextResponse.json({ error: 'A valid visitor ID and status are required' }, { status: 400 });
    }

    const visitorRef = adminDb.collection('societies').doc(profile.societyId).collection('visitors').doc(visitorId);
    await adminDb.runTransaction(async (transaction) => {
      const visitor = await transaction.get(visitorRef);
      if (!visitor.exists) throw new Error('VISITOR_NOT_FOUND');
      const data = visitor.data()!;
      const nextStatus = parsed.data.status;

      if (nextStatus === 'Checked-out') {
        if (profile.role !== 'security' && profile.role !== 'admin') throw new Error('FORBIDDEN');
        if (data.status !== 'Approved') throw new Error('INVALID_TRANSITION');
        transaction.update(visitorRef, { status: 'Checked-out', checkOutTime: new Date().toISOString() });
        return;
      }

      if (profile.role !== 'admin' && (profile.role !== 'resident' || data.residentUserId !== profile.id)) {
        throw new Error('FORBIDDEN');
      }
      if (data.status !== 'Pending') throw new Error('INVALID_TRANSITION');
      transaction.update(visitorRef, { status: nextStatus, approvedBy: profile.id, updatedAt: new Date().toISOString() });
    });

    return NextResponse.json({ message: 'Visitor status updated successfully' });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === 'VISITOR_NOT_FOUND') return NextResponse.json({ error: 'Visitor not found' }, { status: 404 });
      if (error.message === 'FORBIDDEN') return NextResponse.json({ error: 'You are not permitted to perform this visitor action' }, { status: 403 });
      if (error.message === 'INVALID_TRANSITION') return NextResponse.json({ error: 'This visitor status transition is not allowed' }, { status: 409 });
    }
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to update visitor status' }, { status: 500 });
  }
}
