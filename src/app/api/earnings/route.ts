import { NextResponse } from 'next/server';
import { verifyAuthAndGetProfile } from '@/lib/auth-utils';

// Dummy transaction data for a vendor
const transactions = [
    { id: 'txn_1', date: '2025-07-21', listingName: 'Organic Cow Milk (1L)', amount: 65, status: 'Completed' },
    { id: 'txn_2', date: '2025-07-20', listingName: 'Fresh Paneer (200g)', amount: 80, status: 'Completed' },
    { id: 'txn_3', date: '2025-07-19', listingName: 'Organic Cow Milk (1L)', amount: 65, status: 'Completed' },
    { id: 'txn_4', date: '2025-07-18', listingName: 'Ghee (500ml)', amount: 350, status: 'Completed' },
];

// GET: Fetch earnings and transaction data for the logged-in vendor (SECURED)
export async function GET(request: Request) {
    try {
        const profile = await verifyAuthAndGetProfile();
        if (profile.role !== 'vendor') {
            return NextResponse.json({ error: 'Unauthorized: Vendor access required' }, { status: 403 });
        }
        
        // In a real app, you would query your 'transactions' collection in Firestore
        // where the vendorId matches the logged-in user's vendor ID.
        const totalRevenue = transactions.reduce((sum, txn) => sum + txn.amount, 0);
        const totalSales = transactions.length;

        const earningsData = {
            totalRevenue,
            totalSales,
            pendingPayout: totalRevenue * 0.9, // Assuming a 10% commission
            transactions,
        };

        return NextResponse.json(earningsData, { status: 200 });

    } catch (error: any) {
        return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: error.message.includes('Authorization') ? 401 : 500 });
    }
}
