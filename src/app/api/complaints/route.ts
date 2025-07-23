import { NextResponse } from 'next/server';
import { collection, addDoc, getDocs, query, orderBy } from 'firebase/firestore';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile } from '@/lib/auth-utils';

// POST: Create a new complaint (SECURED - Resident only)
export async function POST(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile();
    const body = await request.json();
    const { title, description, category } = body;

    if (!title || !description || !category) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    
    const complaintsSubcollectionRef = collection(adminDb, "societies", profile.societyId, "complaints");
    const docRef = await addDoc(complaintsSubcollectionRef, {
      userId: profile.id,
      residentName: profile.fullName,
      flatNumber: profile.flatNumber,
      title, description, category,
      status: 'Pending',
      date: new Date().toISOString(),
    });

    return NextResponse.json({ message: 'Complaint filed successfully', id: docRef.id }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

// GET: Fetch complaints for the user's society (SECURED)
export async function GET(request: Request) {
    try {
        const profile = await verifyAuthAndGetProfile();
        const complaintsSubcollectionRef = collection(adminDb, "societies", profile.societyId, "complaints");
        const q = query(complaintsSubcollectionRef, orderBy("date", "desc"));

        const querySnapshot = await getDocs(q);
        const complaints: object[] = [];
        querySnapshot.forEach((doc) => {
            complaints.push({ id: doc.id, ...doc.data() });
        });

        return NextResponse.json(complaints, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
