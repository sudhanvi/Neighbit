import { NextResponse } from 'next/server';
import { getFirestore, collection, addDoc, getDocs, query, where, orderBy } from 'firebase/firestore';
import { app } from '@/lib/firebase';

const db = getFirestore(app);

// Create a new Listing for a Vendor
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, name, price, description } = body;

    if (!userId || !name || !price) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const docRef = await addDoc(collection(db, "listings"), {
      userId, // This links the listing to the vendor
      name,
      price: parseFloat(price),
      description,
      status: 'Active',
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({ message: 'Listing created', id: docRef.id }, { status: 201 });
  } catch (error) {
    console.error('Error creating listing:', error);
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

        const listingsRef = collection(db, "listings");
        const q = query(listingsRef, where("userId", "==", userId), orderBy("createdAt", "desc"));

        const querySnapshot = await getDocs(q);
        const listings: object[] = [];
        querySnapshot.forEach((doc) => {
            listings.push({ id: doc.id, ...doc.data() });
        });

        return NextResponse.json(listings, { status: 200 });
    } catch (error) {
        console.error('Error fetching listings:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
