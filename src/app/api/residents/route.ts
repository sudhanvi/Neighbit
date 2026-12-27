import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile, toAuthErrorResponse } from '@/lib/auth-utils';

export async function GET() {
  try {
    const profile = await verifyAuthAndGetProfile();
    const snapshot = await adminDb.collection('users')
      .where('societyId', '==', profile.societyId)
      .orderBy('flatNumber', 'asc').get();
    const residents = snapshot.docs
      .filter((doc) => ['resident', 'admin'].includes(String(doc.data().role)))
      .map((doc) => {
        const data = doc.data();
        return { id: doc.id, fullName: data.fullName, flatNumber: data.flatNumber, residencyType: data.residencyType, role: data.role };
      });
    return NextResponse.json(residents);
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to fetch residents' }, { status: 500 });
  }
}
