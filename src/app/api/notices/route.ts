import { NextResponse } from 'next/server';
import { collection, addDoc, getDocs, query, where, orderBy, doc, getDoc } from 'firebase/firestore';
import { adminDb } from '@/lib/firebase'; // Use adminDb for secure backend operations

// POST: Create a new notice (Admin only)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, author, societyName, title, content } = body;

    if (!userId || !author || !societyName || !title || !content) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    
    // SERVER-SIDE ROLE VERIFICATION
    const userProfileRef = doc(adminDb, "users", userId);
    const userDoc = await getDoc(userProfileRef);

    if (!userDoc.exists() || userDoc.data()?.role !== 'admin') {
        return NextResponse.json({ error: 'Unauthorized: Admin access required' }, { status: 403 });
    }

    const docRef = await addDoc(collection(adminDb, "notices"), {
      userId,
      author,
      societyName,
      title,
      content,
      date: new Date().toISOString(),
    });

    return NextResponse.json({ message: 'Notice published successfully', id: docRef.id }, { status: 201 });
  } catch (error) {
    console.error('Error creating notice:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// GET: Fetch all notices for a society (accessible by all residents)
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const societyName = searchParams.get('societyName');

        if (!societyName) {
            return NextResponse.json({ error: 'Society name is required' }, { status: 400 });
        }

        const noticesRef = collection(adminDb, "notices");
        const q = query(
            noticesRef, 
            where("societyName", "==", societyName),
            orderBy("date", "desc")
        );

        const querySnapshot = await getDocs(q);
        const notices: object[] = [];
        querySnapshot.forEach((doc) => {
            notices.push({ id: doc.id, ...doc.data() });
        });

        return NextResponse.json(notices, { status: 200 });
    } catch (error) {
        console.error('Error fetching notices:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
