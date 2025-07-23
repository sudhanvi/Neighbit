import { NextResponse } from 'next/server';
import { collection, addDoc, getDocs, query } from 'firebase/firestore';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile } from '@/lib/auth-utils';

// POST: Create a new Vendor Profile (SECURED - Vendor only)
export async function POST(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile();
    if (profile.role !== 'vendor') {
        return NextResponse.json({ error: 'Unauthorized: Vendor access required' }, { status: 403 });
    }

    const body = await request.json();
    const { businessName, category, phone, description } = body;
    if (!businessName || !category || !phone) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    const docRef = await addDoc(collection(adminDb, "vendors"), {
      userId: profile.id, name: businessName, category, phone, description,
      isVerified: false, rating: 0, reviewCount: 0,
      image: `https://placehold.co/400x300.png?text=${encodeURIComponent(businessName)}`,
      createdAt: new Date().toISOString(),
    });
    return NextResponse.json({ message: 'Vendor profile created', id: docRef.id }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

// ... (GET function remains the same)
