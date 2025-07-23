import { NextResponse } from 'next/server';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile } from '@/lib/auth-utils';

// GET: Fetch real analytics data for the admin's society
export async function GET(request: Request) {
    try {
        const profile = await verifyAuthAndGetProfile();
        if (profile.role !== 'admin') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
        }

        const complaintsRef = collection(adminDb, "societies", profile.societyId, "complaints");
        const complaintsSnapshot = await getDocs(complaintsRef);

        const complaintStats = {
            total: complaintsSnapshot.size,
            pending: 0,
            inProgress: 0,
            resolved: 0,
        };

        complaintsSnapshot.forEach(doc => {
            const status = doc.data().status;
            if (status === 'Pending') complaintStats.pending++;
            if (status === 'In Progress') complaintStats.inProgress++;
            if (status === 'Resolved') complaintStats.resolved++;
        });

        // Placeholder for financial summary - requires transaction data
        const financialSummary = {
            maintenancePool: { collected: 75000, spent: 32000 },
            eventPool: { collected: 25000, spent: 18000 }
        };

        const analyticsData = {
            complaintStats,
            financialSummary,
        };

        return NextResponse.json(analyticsData, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
