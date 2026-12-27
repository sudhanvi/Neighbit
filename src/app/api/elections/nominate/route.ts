import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile, toAuthErrorResponse } from '@/lib/auth-utils';
import { z } from 'zod';

const nominationSchema = z.object({ electionId: z.string().min(1) }).strict();

export async function POST(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile();
    if (profile.role !== 'resident') return NextResponse.json({ error: 'Only residents can nominate' }, { status: 403 });
    const parsed = nominationSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: 'Election ID is required' }, { status: 400 });

    const electionRef = adminDb.collection('elections').doc(parsed.data.electionId);
    const election = await electionRef.get();
    if (!election.exists || election.data()?.societyId !== profile.societyId || election.data()?.status !== 'Active') {
      return NextResponse.json({ error: 'Active election not found for this society' }, { status: 404 });
    }

    const candidateRef = electionRef.collection('candidates').doc(profile.id);
    await adminDb.runTransaction(async (transaction) => {
      const existing = await transaction.get(candidateRef);
      if (existing.exists) throw new Error('ALREADY_NOMINATED');
      transaction.create(candidateRef, {
        userId: profile.id,
        name: profile.fullName,
        flatNumber: profile.flatNumber,
        nominationDate: new Date().toISOString(),
      });
    });
    return NextResponse.json({ message: 'You have been nominated!', id: candidateRef.id }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === 'ALREADY_NOMINATED') return NextResponse.json({ error: 'You have already nominated yourself' }, { status: 409 });
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to submit nomination' }, { status: 500 });
  }
}
