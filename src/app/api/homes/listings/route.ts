import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile, toAuthErrorResponse } from '@/lib/auth-utils';

export async function GET() {
  try {
    const profile = await verifyAuthAndGetProfile();
    const snapshot = await adminDb.collection('propertyListings')
      .where('societyId', '==', profile.societyId)
      .orderBy('createdAt', 'desc').limit(20).get();
    return NextResponse.json(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to fetch property listings' }, { status: 500 });
  }
}
