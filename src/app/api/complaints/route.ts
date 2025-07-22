import { NextResponse } from 'next/server';
import { collection, addDoc, getDocs, query, orderBy, limit, startAfter, DocumentSnapshot, getDoc, doc } from 'firebase/firestore';
import { adminDb } from '@/lib/firebase/admin';
import type { Complaint } from '@/lib/types';

// ... (POST function remains the same)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, residentName, flatNumber, societyId, title, description, category } = body;

    if (!societyId || !userId || !title) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    const complaintsSubcollectionRef = collection(adminDb, "societies", societyId, "complaints");
    const docRef = await addDoc(complaintsSubcollectionRef, {
      userId, residentName, flatNumber, title, description, category,
      status: 'Pending',
      date: new Date().toISOString(),
    });
    return NextResponse.json({ message: 'Complaint filed successfully', id: docRef.id }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// GET: Fetch complaints with pagination
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const societyId = searchParams.get('societyId');
        const lastVisibleId = searchParams.get('lastVisible');
        const pageSize = 5; // Number of documents to fetch per page

        if (!societyId) {
            return NextResponse.json({ error: 'Society ID is required' }, { status: 400 });
        }

        const complaintsSubcollectionRef = collection(adminDb, "societies", societyId, "complaints");
        
        let q;
        if (lastVisibleId) {
            const lastVisibleDocRef = doc(adminDb, "societies", societyId, "complaints", lastVisibleId);
            const lastVisibleDoc = await getDoc(lastVisibleDocRef);
            if (!lastVisibleDoc.exists()) {
                 return NextResponse.json({ error: 'Invalid cursor' }, { status: 400 });
            }
            q = query(complaintsSubcollectionRef, orderBy("date", "desc"), startAfter(lastVisibleDoc), limit(pageSize));
        } else {
            q = query(complaintsSubcollectionRef, orderBy("date", "desc"), limit(pageSize));
        }

        const querySnapshot = await getDocs(q);
        const complaints: Complaint[] = [];
        querySnapshot.forEach((doc) => {
            complaints.push({ id: doc.id, ...doc.data() } as Complaint);
        });

        // Get the ID of the last document for the next page's cursor
        const nextCursor = querySnapshot.docs.length === pageSize ? querySnapshot.docs[querySnapshot.docs.length - 1].id : null;

        return NextResponse.json({ complaints, nextCursor }, { status: 200 });
    } catch (error) {
        console.error("Error fetching complaints with pagination: ", error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
