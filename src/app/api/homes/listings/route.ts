import { NextResponse } from 'next/server';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { adminDb } from '@/lib/firebase/admin';

// GET: Fetch property listings
export async function GET(request: Request) {
    try {
        // In a real app, you would add filtering by society, city, etc.
        const listingsRef = collection(adminDb, "propertyListings");
        const q = query(listingsRef, orderBy("createdAt", "desc"), limit(20));

        const querySnapshot = await getDocs(q);
        const listings: object[] = [];
        querySnapshot.forEach((doc) => {
            listings.push({ id: doc.id, ...doc.data() });
        });

        return NextResponse.json(listings, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
