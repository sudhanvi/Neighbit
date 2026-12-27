import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile, toAuthErrorResponse } from '@/lib/auth-utils';
import { z } from 'zod';

const visitorStatusSchema = z.object({
  status: z.enum(['Approved', 'Denied', 'Checked-out']),
}).strict();

type RouteContext = { params: Promise<{ visitorId: string }> };

export async function PATCH(request: Request, { params }: RouteContext) {
  try {
    const profile = await verifyAuthAndGetProfile();
    const { visitorId } = await params;
    if (!visitorId) return NextResponse.json({ error: 'Visitor ID is required' }, { status: 400 });

    const parsed = visitorStatusSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid visitor status', details: parsed.error.flatten() }, { status: 400 });
    }

    const visitorRef = adminDb.collection('societies').doc(profile.societyId).collection('visitors').doc(visitorId);
    const visitor = await visitorRef.get();
    if (!visitor.exists) return NextResponse.json({ error: 'Visitor not found' }, { status: 404 });

    const visitorData = visitor.data()!;
    const nextStatus = parsed.data.status;
    const isResidentApproval = nextStatus === 'Approved' || nextStatus === 'Denied';

    if (isResidentApproval && profile.role !== 'admin' && visitorData.residentUserId !== profile.id) {
      return NextResponse.json({ error: 'You can only approve visitors for your own flat' }, { status: 403 });
    }
    if (nextStatus === 'Checked-out' && profile.role !== 'security' && profile.role !== 'admin') {
      return NextResponse.json({ error: 'Security or admin access required to check out visitors' }, { status: 403 });
    }
    if (visitorData.status !== 'Pending' && isResidentApproval) {
      return NextResponse.json({ error: 'Only pending visitors can be approved or denied' }, { status: 409 });
    }
    if (visitorData.status !== 'Approved' && nextStatus === 'Checked-out') {
      return NextResponse.json({ error: 'Only approved visitors can be checked out' }, { status: 409 });
    }

    await visitorRef.update({
      status: nextStatus,
      updatedAt: new Date().toISOString(),
      ...(nextStatus === 'Checked-out' ? { checkOutTime: new Date().toISOString() } : {}),
    });
    return NextResponse.json({ message: 'Visitor status updated successfully' });
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to update visitor status' }, { status: 500 });
  }
}
