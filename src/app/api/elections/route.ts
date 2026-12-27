import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile, toAuthErrorResponse } from '@/lib/auth-utils';
import { z } from 'zod';

const electionSchema = z.object({ name: z.string().trim().min(3).max(120) }).strict();

export async function GET() {
  try {
    const profile = await verifyAuthAndGetProfile();
    const snapshot = await adminDb.collection('elections')
      .where('societyId', '==', profile.societyId)
      .where('status', '==', 'active')
      .orderBy('startDate', 'desc')
      .limit(1).get();

    if (snapshot.empty) return NextResponse.json({ error: 'No active election found' }, { status: 404 });
    const election = snapshot.docs[0];
    return NextResponse.json({ id: election.id, ...election.data() });
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to fetch election' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile();
    if (profile.role !== 'admin') return NextResponse.json({ error: 'Admin access required' }, { status: 403 });

    const parsed = electionSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid election name', details: parsed.error.flatten() }, { status: 400 });
    }

    const electionRef = adminDb.collection('elections').doc();
    await electionRef.create({
      name: parsed.data.name,
      societyId: profile.societyId,
      status: 'active',
      startDate: new Date().toISOString(),
      createdBy: profile.id,
    });
    return NextResponse.json({ message: 'Election started successfully', id: electionRef.id }, { status: 201 });
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to start election' }, { status: 500 });
  }
}
