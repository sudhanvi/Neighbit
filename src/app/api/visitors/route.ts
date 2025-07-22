import { NextResponse } from 'next/server';
import { collection, addDoc, getDocs, query, where, orderBy } from 'firebase/firestore';
import { adminDb } from '@/lib/firebase/admin';
import type { Visitor } from '@/lib/types';

// POST: Check-in a new visitor
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { visitorName, flatNumber, vehicleNumber, societyName } = body;
    if (!visitorName || !flatNumber || !societyName) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    const docRef = await addDoc(collection(adminDb, "visitors"), {
      visitorName, flatNumber, vehicleNumber: vehicleNumber || 'N/A', societyName,
      checkInTime: new Date().toISOString(),
      status: 'Pending',
    });
    return NextResponse.json({ message: 'Visitor pending approval', id: docRef.id }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// GET: Fetch all visitors for a society
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const societyName = searchParams.get('societyName');
        if (!societyName) {
            return NextResponse.json({ error: 'Society name is required' }, { status: 400 });
        }
        const visitorsRef = collection(adminDb, "visitors");
        const q = query(visitorsRef, where("societyName", "==", societyName), orderBy("checkInTime", "desc"));
        const querySnapshot = await getDocs(q);
        const visitors: Visitor[] = [];
        querySnapshot.forEach((doc) => {
            visitors.push({ id: doc.id, ...doc.data() } as Visitor);
        });
        return NextResponse.json(visitors, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
