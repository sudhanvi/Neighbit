import { NextResponse } from 'next/server';
import { getFirestore, collection, addDoc, getDocs, query } from 'firebase/firestore';
import { app } from '@/lib/firebase';

const db = getFirestore(app);

// Create a new Vendor Profile
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, businessName, category, phone, description } = body;

    if (!userId || !businessName || !category || !phone) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const docRef = await addDoc(collection(db, "vendors"), {
      userId,
      name: businessName,
      category,
      phone,
      description,
      isVerified: false, // Default to not verified
      rating: 0, // Default rating
      image: `https://placehold.co/400x300.png?text=${encodeURIComponent(businessName)}`, // Placeholder image
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({ message: 'Vendor profile created', id: docRef.id }, { status: 201 });
  } catch (error) {
    console.error('Error creating vendor:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// Fetch all Vendors for the marketplace
export async function GET(request: Request) {
    try {
        const vendorsRef = collection(db, "vendors");
        const q = query(vendorsRef);
        const querySnapshot = await getDocs(q);
        const vendors: object[] = [];
        querySnapshot.forEach((doc) => {
            vendors.push({ id: doc.id, ...doc.data() });
        });
        return NextResponse.json(vendors, { status: 200 });
    } catch (error) {
        console.error('Error fetching vendors:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
