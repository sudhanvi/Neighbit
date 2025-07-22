import { NextResponse } from 'next/server';
import { collection, addDoc, getDocs, query, where, orderBy } from 'firebase/firestore';
import { adminDb } from '@/lib/firebase/admin';

// This could be defined in lib/types.ts as well
interface Listing {
  id: string;
  userId: string;
  name: string;
  price: number;
  description: string;
  status: 'Active' | 'Archived';
  createdAt: string;
}

// Create a new Listing for a Vendor
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, name, price, description } = body;
    if (!userId || !name || !price) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    const docRef = await addDoc(collection(adminDb, "listings"), {
      userId, name, price: parseFloat(price), description, status: 'Active',
      createdAt: new Date().toISOString(),
    });
    return NextResponse.json({ message: 'Listing created', id: docRef.id }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// Fetch all listings for a specific vendor (userId)
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const userId = searchParams.get('userId');
        if (!userId) {
            return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
        }
        const listingsRef = collection(adminDb, "listings");
        const q = query(listingsRef, where("userId", "==", userId), orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);
        const listings: Listing[] = [];
        querySnapshot.forEach((doc) => {
            listings.push({ id: doc.id, ...doc.data() } as Listing);
        });
        return NextResponse.json(listings, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
