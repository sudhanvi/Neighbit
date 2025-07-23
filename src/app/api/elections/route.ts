import { NextResponse } from 'next/server';
import { collection, addDoc, getDocs, query, where, limit, orderBy } from 'firebase/firestore';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile } from '@/lib/auth-utils';

// GET: Fetch the current active election for a society
export async function GET(request: Request) {
    try {
        const profile = await verifyAuthAndGetProfile();
        const societyId = profile.societyId;

        const electionsRef = collection(adminDb, "elections");
        const q = query(
            electionsRef, 
            where("societyId", "==", societyId),
            where("status", "==", "active"),
            orderBy("startDate", "desc"),
            limit(1)
        );

        const querySnapshot = await getDocs(q);
        if (querySnapshot.empty) {
            return NextResponse.json({ error: 'No active election found' }, { status: 404 });
        }
        
        const electionDoc = querySnapshot.docs[0];
        return NextResponse.json({ id: electionDoc.id, ...electionDoc.data() }, { status: 200 });

    } catch (error: any) {
         return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
    }
}

// POST: Start a new election (Admin-only in the future, for now any resident can start the first one)
export async function POST(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile();
    const { name } = await request.json();

    if (!name) {
      return NextResponse.json({ error: 'Election name is required' }, { status: 400 });
    }

    const docRef = await addDoc(collection(adminDb, "elections"), {
      name,
      societyId: profile.societyId,
      status: 'active',
      startDate: new Date().toISOString(),
      createdBy: profile.id,
    });

    return NextResponse.json({ message: 'Election started successfully', id: docRef.id }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
