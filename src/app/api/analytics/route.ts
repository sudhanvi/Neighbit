import { NextResponse } from 'next/server';

// In a real app, this data would be aggregated from your Firestore collections.
const analyticsData = {
    complaintStats: {
        total: 25,
        pending: 8,
        inProgress: 5,
        resolved: 12,
    },
    financialSummary: {
        maintenancePool: {
            collected: 75000,
            spent: 32000,
        },
        eventPool: {
            collected: 25000,
            spent: 18000,
        }
    },
    complaintsByCategory: [
        { category: 'Water', count: 8 },
        { category: 'Electricity', count: 5 },
        { category: 'Security', count: 3 },
        { category: 'Maintenance', count: 7 },
        { category: 'Other', count: 2 },
    ]
};

export async function GET(request: Request) {
    try {
        // Here you would run Firestore queries to generate this data dynamically
        return NextResponse.json(analyticsData, { status: 200 });
    } catch (error) {
        console.error('Error fetching analytics:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
