import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile, toAuthErrorResponse } from '@/lib/auth-utils';

export async function GET() {
  try {
    const profile = await verifyAuthAndGetProfile();
    if (profile.role !== 'admin') return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });

    const [complaintsSnapshot, poolsSnapshot] = await Promise.all([
      adminDb.collection('societies').doc(profile.societyId).collection('complaints').get(),
      adminDb.collection('financialPools').where('societyId', '==', profile.societyId).get(),
    ]);

    const complaintStats = { total: complaintsSnapshot.size, pending: 0, inProgress: 0, resolved: 0 };
    complaintsSnapshot.forEach((doc) => {
      const status = doc.data().status;
      if (status === 'Pending') complaintStats.pending++;
      if (status === 'In Progress') complaintStats.inProgress++;
      if (status === 'Resolved' || status === 'Closed') complaintStats.resolved++;
    });

    const financialSummary = poolsSnapshot.docs.reduce((summary, doc) => {
      const pool = doc.data();
      summary.collected += Number(pool.totalCollected) || 0;
      summary.spent += Number(pool.totalSpent) || 0;
      return summary;
    }, { collected: 0, spent: 0 });

    return NextResponse.json({ complaintStats, financialSummary });
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to load analytics' }, { status: 500 });
  }
}
