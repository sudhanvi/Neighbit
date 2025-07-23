import { NextResponse } from 'next/server';
import { collection, getDocs, query, where, limit } from 'firebase/firestore';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile } from '@/lib/auth-utils';

// GET: Fetch the vendor profile associated with the currently logged-in user
export async function GET(request: Request) {
    try {
        const profile = await verifyAuthAndGetProfile();
        if (profile.role !== 'vendor') {
            return NextResponse.json({ error: 'Unauthorized: Vendor access required' }, { status: 403 });
        }

        const vendorsRef = collection(adminDb, "vendors");
        // Find the vendor document where the userId matches the authenticated user's ID
        const q = query(vendorsRef, where("userId", "==", profile.userId), limit(1));
        
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
            return NextResponse.json({ error: 'Vendor profile not found for this user' }, { status: 404 });
        }

        const vendorDoc = querySnapshot.docs[0];
        const vendorProfile = { id: vendorDoc.id, ...vendorDoc.data() };

        return NextResponse.json(vendorProfile, { status: 200 });

    } catch (error: any) {
        return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
