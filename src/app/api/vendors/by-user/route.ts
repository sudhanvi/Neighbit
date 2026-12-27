import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile, toAuthErrorResponse } from '@/lib/auth-utils';

export async function GET() {
  try {
    const profile = await verifyAuthAndGetProfile();
    if (profile.role !== 'vendor') return NextResponse.json({ error: 'Vendor access required' }, { status: 403 });
    const snapshot = await adminDb.collection('vendors').where('userId', '==', profile.id).limit(1).get();
    if (snapshot.empty) return NextResponse.json({ error: 'Vendor profile not found' }, { status: 404 });
    const vendor = snapshot.docs[0];
    return NextResponse.json({ id: vendor.id, ...vendor.data() });
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to fetch vendor profile' }, { status: 500 });
  }
}
