import { NextResponse } from 'next/server';
import { doc, runTransaction } from 'firebase/firestore';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile } from '@/lib/auth-utils';

// POST: Cast a vote in an election
export async function POST(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile();
    const { electionId, candidateId } = await request.json();

    if (!electionId || !candidateId) {
      return NextResponse.json({ error: 'Election ID and Candidate ID are required' }, { status: 400 });
    }

    const voteRef = doc(adminDb, "elections", electionId, "votes", profile.flatNumber);

    // Use a transaction to ensure a flat can only vote once.
    await runTransaction(adminDb, async (transaction) => {
        const voteDoc = await transaction.get(voteRef);
        if (voteDoc.exists()) {
            throw new Error('This flat has already voted in this election.');
        }
        transaction.set(voteRef, {
            candidateId: candidateId,
            voterUserId: profile.id,
            votedAt: new Date().toISOString(),
        });
    });

    return NextResponse.json({ message: 'Your vote has been cast successfully!' }, { status: 201 });
  } catch (error: any) {
    if (error.message.includes('already voted')) {
        return NextResponse.json({ error: error.message }, { status: 409 }); // 409 Conflict
    }
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
