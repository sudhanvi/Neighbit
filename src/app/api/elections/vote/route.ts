import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile, toAuthErrorResponse } from '@/lib/auth-utils';
import { z } from 'zod';

const voteSchema = z.object({
  electionId: z.string().min(1),
  candidateId: z.string().min(1),
}).strict();

export async function POST(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile();
    if (profile.role !== 'resident') {
      return NextResponse.json({ error: 'Only residents can vote' }, { status: 403 });
    }

    const parsed = voteSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid vote payload', details: parsed.error.flatten() }, { status: 400 });
    }

    const electionRef = adminDb.collection('elections').doc(parsed.data.electionId);
    const candidateRef = electionRef.collection('candidates').doc(parsed.data.candidateId);
    const voteRef = electionRef.collection('votes').doc(profile.flatNumber.trim().toLowerCase());

    await adminDb.runTransaction(async (transaction) => {
      const [election, candidate, existingVote] = await Promise.all([
        transaction.get(electionRef),
        transaction.get(candidateRef),
        transaction.get(voteRef),
      ]);

      if (!election.exists || election.data()?.societyId !== profile.societyId) {
        throw new Error('ELECTION_NOT_FOUND');
      }
      if (election.data()?.status !== 'active') throw new Error('ELECTION_CLOSED');
      if (!candidate.exists) throw new Error('CANDIDATE_NOT_FOUND');
      if (existingVote.exists) throw new Error('ALREADY_VOTED');

      transaction.create(voteRef, {
        candidateId: candidateRef.id,
        voterUserId: profile.id,
        flatNumber: profile.flatNumber,
        votedAt: new Date().toISOString(),
      });
    });

    return NextResponse.json({ message: 'Your vote has been recorded' }, { status: 201 });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === 'ALREADY_VOTED') return NextResponse.json({ error: 'This flat has already voted' }, { status: 409 });
      if (error.message === 'ELECTION_CLOSED') return NextResponse.json({ error: 'This election is closed' }, { status: 409 });
      if (error.message === 'ELECTION_NOT_FOUND' || error.message === 'CANDIDATE_NOT_FOUND') {
        return NextResponse.json({ error: 'Election or candidate not found' }, { status: 404 });
      }
    }
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to record vote' }, { status: 500 });
  }
}
