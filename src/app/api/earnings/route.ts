import { NextResponse } from 'next/server';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile } from '@/lib/auth-utils';
import type { Transaction } from '@/lib/types';

// GET: Fetch real earnings and transaction data for the logged-in vendor
export async function GET(request: Request) {
    try {
        const profile = await verifyAuthAndGetProfile();
        if (profile.role !== 'vendor') {
            return NextResponse.json({ error: 'Unauthorized: Vendor access required' }, { status: 403 });
        }
        
        const transactionsRef = collection(adminDb, "transactions");
        const q = query(transactionsRef, where("vendorUserId", "==", profile.id));

        const querySnapshot = await getDocs(q);
        const transactions: Transaction[] = [];
        querySnapshot.forEach((doc) => {
            transactions.push({ id: doc.id, ...doc.data() } as Transaction);
        });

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
        return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
