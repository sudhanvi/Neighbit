import { NextResponse } from 'next/server';
// import { adminDb } from '@/lib/firebase/admin';

const analyticsData = {
    complaintStats: { total: 25, pending: 8, inProgress: 5, resolved: 12 },
    financialSummary: { maintenancePool: { collected: 75000, spent: 32000 }, eventPool: { collected: 25000, spent: 18000 } },
    complaintsByCategory: [ { category: 'Water', count: 8 }, { category: 'Electricity', count: 5 }, { category: 'Security', count: 3 }, { category: 'Maintenance', count: 7 }, { category: 'Other', count: 2 } ]
};

export async function GET(request: Request) {
    try {
        return NextResponse.json(analyticsData, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
