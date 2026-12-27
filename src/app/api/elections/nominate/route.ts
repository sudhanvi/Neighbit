import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile, toAuthErrorResponse } from '@/lib/auth-utils';
import { z } from 'zod';

const nominationSchema = z.object({ electionId: z.string().min(1) }).strict();

export async function POST(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile();
    if (profile.role !== 'resident') {
      return NextResponse.json({ error: 'Only residents can nominate themselves' }, { status: 403 });
    }

    const parsed = nominationSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: 'Invalid election ID' }, { status: 400 });

    const electionRef = adminDb.collection('elections').doc(parsed.data.electionId);
    const election = await electionRef.get();
    if (!election.exists || election.data()?.societyId !== profile.societyId) {
      return NextResponse.json({ error: 'Election not found' }, { status: 404 });
    }
    if (election.data()?.status !== 'active') {
      return NextResponse.json({ error: 'This election is not accepting nominations' }, { status: 409 });
    }

    const candidateRef = electionRef.collection('candidates').doc(profile.id);
    try {
      await candidateRef.create({
        userId: profile.id,
        name: profile.fullName,
        flatNumber: profile.flatNumber,
        nominationDate: new Date().toISOString(),
      });
    } catch {
      return NextResponse.json({ error: 'You have already nominated yourself' }, { status: 409 });
    }

    return NextResponse.json({ message: 'You have been nominated', id: candidateRef.id }, { status: 201 });
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to submit nomination' }, { status: 500 });
  }
}
