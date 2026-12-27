import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile, toAuthErrorResponse } from '@/lib/auth-utils';

export async function GET(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile();
    const electionId = new URL(request.url).searchParams.get('electionId');
    if (!electionId) return NextResponse.json({ error: 'Election ID is required' }, { status: 400 });

    const election = await adminDb.collection('elections').doc(electionId).get();
    if (!election.exists || election.data()?.societyId !== profile.societyId) {
      return NextResponse.json({ error: 'Election not found' }, { status: 404 });
    }

    const snapshot = await adminDb.collection('elections').doc(electionId)
      .collection('candidates').orderBy('nominationDate', 'asc').limit(200).get();
    return NextResponse.json(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to fetch election candidates' }, { status: 500 });
  }
}
