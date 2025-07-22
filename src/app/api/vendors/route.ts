import { NextResponse } from 'next/server';
import { collection, addDoc, getDocs, query } from 'firebase/firestore';
import { adminDb } from '@/lib/firebase/admin';
import type { Vendor } from '@/lib/types';

// Create a new Vendor Profile
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, businessName, category, phone, description } = body;
    if (!userId || !businessName || !category || !phone) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    const docRef = await addDoc(collection(adminDb, "vendors"), {
      userId, name: businessName, category, phone, description,
      isVerified: false, rating: 0,
      image: `https://placehold.co/400x300.png?text=${encodeURIComponent(businessName)}`,
      createdAt: new Date().toISOString(),
    });
    return NextResponse.json({ message: 'Vendor profile created', id: docRef.id }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// Fetch all Vendors for the marketplace
export async function GET(request: Request) {
    try {
        const vendorsRef = collection(adminDb, "vendors");
        const q = query(vendorsRef);
        const querySnapshot = await getDocs(q);
        const vendors: Vendor[] = [];
        querySnapshot.forEach((doc) => {
            vendors.push({ id: doc.id, ...doc.data() } as Vendor);
        });
        return NextResponse.json(vendors, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
