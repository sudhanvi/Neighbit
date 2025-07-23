import { NextResponse } from 'next/server';
import { collection, addDoc } from 'firebase/firestore';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile } from '@/lib/auth-utils';

// POST: Nominate self as a candidate
export async function POST(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile();
    const { electionId } = await request.json();

    if (!electionId) {
      return NextResponse.json({ error: 'Election ID is required' }, { status: 400 });
    }

    // Path to the candidates subcollection: /elections/{electionId}/candidates
    const candidatesRef = collection(adminDb, "elections", electionId, "candidates");
    
    // In a real app, you would check if the user has already been nominated.

    const docRef = await addDoc(candidatesRef, {
      userId: profile.id,
      name: profile.fullName,
      flatNumber: profile.flatNumber,
      nominationDate: new Date().toISOString(),
    });

    return NextResponse.json({ message: 'You have been nominated!', id: docRef.id }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
