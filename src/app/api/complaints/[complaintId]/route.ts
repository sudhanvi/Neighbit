import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile, toAuthErrorResponse } from '@/lib/auth-utils';
import { z } from 'zod';

const statusSchema = z.object({
  status: z.enum(['Pending', 'In Progress', 'Resolved', 'Rejected']),
}).strict();

type RouteContext = { params: Promise<{ complaintId: string }> };

export async function PATCH(request: Request, { params }: RouteContext) {
  try {
    const profile = await verifyAuthAndGetProfile();
    if (profile.role !== 'admin') return NextResponse.json({ error: 'Admin access required' }, { status: 403 });

    const { complaintId } = await params;
    const parsed = statusSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid complaint status', details: parsed.error.flatten() }, { status: 400 });
    }

    const complaintRef = adminDb.collection('societies').doc(profile.societyId).collection('complaints').doc(complaintId);
    const complaint = await complaintRef.get();
    if (!complaint.exists) return NextResponse.json({ error: 'Complaint not found' }, { status: 404 });

    await complaintRef.update({ status: parsed.data.status, updatedAt: new Date().toISOString() });
    return NextResponse.json({ message: 'Complaint status updated successfully' });
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to update complaint' }, { status: 500 });
  }
}
