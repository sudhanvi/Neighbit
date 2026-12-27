import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile, toAuthErrorResponse } from '@/lib/auth-utils';

export async function GET() {
  try {
    const profile = await verifyAuthAndGetProfile();
    if (profile.role !== 'vendor') return NextResponse.json({ error: 'Vendor access required' }, { status: 403 });

    // Only completed transactions count as earned revenue.
    const snapshot = await adminDb.collection('transactions')
      .where('vendorUserId', '==', profile.id)
      .where('status', '==', 'Completed').get();
    const transactions = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    const totalRevenue = transactions.reduce<number>((sum, txn) => sum + (Number(txn.amount) || 0), 0);
    return NextResponse.json({
      totalRevenue,
      totalSales: transactions.length,
      pendingPayout: 0,
      transactions,
    });
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to fetch earnings' }, { status: 500 });
  }
}
