import { NextResponse } from 'next/server';
import { getFirestore, collection, addDoc, getDocs, query, where, orderBy } from 'firebase/firestore';
import { app } from '@/lib/firebase';

const db = getFirestore(app);

// Function to handle POST requests to /api/notices (Create a new notice)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, author, societyName, title, content } = body;

    if (!userId || !author || !societyName || !title || !content) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const docRef = await addDoc(collection(db, "notices"), {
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

// Function to handle GET requests to /api/notices (Fetch all notices for a society)
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const societyName = searchParams.get('societyName');

        if (!societyName) {
            return NextResponse.json({ error: 'Society name is required' }, { status: 400 });
        }

        const noticesRef = collection(db, "notices");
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
