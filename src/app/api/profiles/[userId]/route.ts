import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile, toAuthErrorResponse } from '@/lib/auth-utils';
import { z } from 'zod';

const updateProfileSchema = z.object({
  fullName: z.string().trim().min(3).max(100).optional(),
  flatNumber: z.string().trim().min(1).max(30).optional(),
}).strict();

const roleSchema = z.object({
  role: z.enum(['resident', 'security', 'admin']),
}).strict();

type RouteContext = { params: Promise<{ userId: string }> };

export async function GET(_request: Request, { params }: RouteContext) {
  try {
    const actor = await verifyAuthAndGetProfile();
    const { userId } = await params;

    if (actor.id !== userId && actor.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
    if (actor.role === 'admin' && actor.id !== userId) {
      // Admins may inspect profiles only inside their own society.
      const target = await adminDb.collection('users').doc(userId).get();
      if (!target.exists || target.data()?.societyId !== actor.societyId) {
        return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
      }
      return NextResponse.json({ id: target.id, ...target.data() }, { status: 200 });
    }

    const userDoc = await adminDb.collection('users').doc(userId).get();
    if (!userDoc.exists) return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
    return NextResponse.json({ id: userDoc.id, ...userDoc.data() }, { status: 200 });
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to fetch profile' }, { status: 500 });
  }
}

export async function PATCH(request: Request, { params }: RouteContext) {
  try {
    const actor = await verifyAuthAndGetProfile();
    const { userId } = await params;
    const body = await request.json();

    if (actor.id === userId) {
      const parsed = updateProfileSchema.safeParse(body);
      if (!parsed.success || Object.keys(parsed.data ?? {}).length === 0) {
        return NextResponse.json({ error: 'Invalid profile update', details: parsed.success ? undefined : parsed.error.flatten() }, { status: 400 });
      }
      await adminDb.collection('users').doc(userId).update({
        ...parsed.data,
        updatedAt: new Date().toISOString(),
      });
      return NextResponse.json({ message: 'Profile updated successfully' });
    }

    if (actor.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const targetRef = adminDb.collection('users').doc(userId);
    const target = await targetRef.get();
    if (!target.exists || target.data()?.societyId !== actor.societyId) {
      return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
    }

    const parsedRole = roleSchema.safeParse(body);
    if (!parsedRole.success) {
      return NextResponse.json({ error: 'Only a valid role change is allowed for another user' }, { status: 400 });
    }
    await targetRef.update({ role: parsedRole.data.role, updatedAt: new Date().toISOString() });
    return NextResponse.json({ message: 'Role updated successfully' });
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to update profile' }, { status: 500 });
  }
}
