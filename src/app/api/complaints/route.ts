import { NextResponse } from 'next/server';
import { getFirestore, collection, addDoc, getDocs, query, where, orderBy } from 'firebase/firestore';
import { app } from '@/lib/firebase';

const db = getFirestore(app);

// Function to handle POST requests to /api/complaints (Create a new complaint)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, residentName, flatNumber, societyName, title, description, category } = body;

    if (!userId || !residentName || !flatNumber || !societyName || !title || !description || !category) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Add a new document with a generated ID to the "complaints" collection
    const docRef = await addDoc(collection(db, "complaints"), {
      userId,
      residentName,
      flatNumber,
      societyName,
      title,
      description,
      category,
      status: 'Pending', // Default status for new complaints
      date: new Date().toISOString(),
    });

    return NextResponse.json({ message: 'Complaint filed successfully', id: docRef.id }, { status: 201 });
  } catch (error) {
    console.error('Error creating complaint:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// Function to handle GET requests to /api/complaints (Fetch all complaints for a society)
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const societyName = searchParams.get('societyName');

        if (!societyName) {
            return NextResponse.json({ error: 'Society name is required' }, { status: 400 });
        }

        const complaintsRef = collection(db, "complaints");
        // Create a query against the collection
        const q = query(
            complaintsRef, 
            where("societyName", "==", societyName),
            orderBy("date", "desc") // Show the newest complaints first
        );

        const querySnapshot = await getDocs(q);
        const complaints: object[] = [];
        querySnapshot.forEach((doc) => {
            complaints.push({ id: doc.id, ...doc.data() });
        });

        return NextResponse.json(complaints, { status: 200 });
    } catch (error) {
        console.error('Error fetching complaints:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
