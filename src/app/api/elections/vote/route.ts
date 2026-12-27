import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile, toAuthErrorResponse } from '@/lib/auth-utils';
import { z } from 'zod';

const voteSchema = z.object({ electionId: z.string().min(1), candidateId: z.string().min(1) }).strict();

export async function POST(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile();
    if (profile.role !== 'resident') return NextResponse.json({ error: 'Only residents can vote' }, { status: 403 });
    const parsed = voteSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: 'Election and candidate are required' }, { status: 400 });

    const electionRef = adminDb.collection('elections').doc(parsed.data.electionId);
    const candidateRef = electionRef.collection('candidates').doc(parsed.data.candidateId);
    // The current product rule is one vote per flat; confirm this with the society before launch.
    const voteId = profile.flatNumber.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '_');
    const voteRef = electionRef.collection('votes').doc(voteId);

    await adminDb.runTransaction(async (transaction) => {
      const [election, candidate, existingVote] = await Promise.all([
        transaction.get(electionRef), transaction.get(candidateRef), transaction.get(voteRef),
      ]);
      if (!election.exists || election.data()?.societyId !== profile.societyId || election.data()?.status !== 'active') {
        throw new Error('ELECTION_UNAVAILABLE');
      }
      if (!candidate.exists) throw new Error('CANDIDATE_NOT_FOUND');
      if (existingVote.exists) throw new Error('ALREADY_VOTED');
      transaction.create(voteRef, { candidateId: candidateRef.id, voterUserId: profile.id, votedAt: new Date().toISOString() });
    });
    return NextResponse.json({ message: 'Your vote has been cast successfully!' }, { status: 201 });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === 'ALREADY_VOTED') return NextResponse.json({ error: 'This flat has already voted in this election.' }, { status: 409 });
      if (error.message === 'ELECTION_UNAVAILABLE' || error.message === 'CANDIDATE_NOT_FOUND') return NextResponse.json({ error: 'Election or candidate is unavailable' }, { status: 404 });
    }
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to cast vote' }, { status: 500 });
  }
}
