import { NextResponse } from 'next/server';
import { collection, addDoc, getDocs, query, where, orderBy, doc, getDoc } from 'firebase/firestore';
import { adminDb, adminAuth } from '@/lib/firebase/admin';
import { headers } from 'next/headers';
import type { Notice } from '@/lib/types';

// POST: Create a new notice (Admin only)
export async function POST(request: Request) {
  try {
    const headersList = headers();
    const authorization = headersList.get('authorization');
    if (!authorization) {
        return NextResponse.json({ error: 'Authorization header required' }, { status: 401 });
    }
    const token = authorization.split('Bearer ')[1];
    const decodedToken = await adminAuth.verifyIdToken(token);
    const userId = decodedToken.uid;
    const userProfileRef = doc(adminDb, "users", userId);
    const userDoc = await getDoc(userProfileRef);
    if (!userDoc.exists() || userDoc.data()?.role !== 'admin') {
        return NextResponse.json({ error: 'Unauthorized: Admin access required' }, { status: 403 });
    }
    const body = await request.json();
    const { author, societyName, title, content } = body;
    if (!author || !societyName || !title || !content) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    const docRef = await addDoc(collection(adminDb, "notices"), {
      userId, author, societyName, title, content,
      date: new Date().toISOString(),
    });
    return NextResponse.json({ message: 'Notice published successfully', id: docRef.id }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// GET: Fetch all notices for a society
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const societyName = searchParams.get('societyName');
        if (!societyName) {
            return NextResponse.json({ error: 'Society name is required' }, { status: 400 });
        }
        const noticesRef = collection(adminDb, "notices");
        const q = query(noticesRef, where("societyName", "==", societyName), orderBy("date", "desc"));
        const querySnapshot = await getDocs(q);
        const notices: Notice[] = [];
        querySnapshot.forEach((doc) => {
            notices.push({ id: doc.id, ...doc.data() } as Notice);
        });
        return NextResponse.json(notices, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
