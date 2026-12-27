import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile, toAuthErrorResponse } from '@/lib/auth-utils';
import { z } from 'zod';

const poolSchema = z.object({
  name: z.string().trim().min(2).max(120),
  description: z.string().trim().max(2000).default(''),
  goalAmount: z.number().finite().nonnegative().max(1_000_000_000).default(0),
}).strict();

export async function GET() {
  try {
    const profile = await verifyAuthAndGetProfile();
    const snapshot = await adminDb.collection('financialPools')
      .where('societyId', '==', profile.societyId)
      .orderBy('createdAt', 'desc').limit(100).get();

    return NextResponse.json(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to fetch financial pools' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile();
    if (profile.role !== 'admin') return NextResponse.json({ error: 'Admin access required' }, { status: 403 });

    const parsed = poolSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid financial pool details', details: parsed.error.flatten() }, { status: 400 });
    }

    const poolRef = adminDb.collection('financialPools').doc();
    await poolRef.create({
      ...parsed.data,
      societyId: profile.societyId,
      societyName: profile.societyName,
      totalCollected: 0,
      totalSpent: 0,
      createdAt: new Date().toISOString(),
      createdBy: profile.id,
    });
    return NextResponse.json({ message: 'Financial pool created', id: poolRef.id }, { status: 201 });
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to create financial pool' }, { status: 500 });
  }
}
