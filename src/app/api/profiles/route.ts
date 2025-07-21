import { NextResponse } from 'next/server';
import { getFirestore, doc, setDoc } from 'firebase/firestore';
import { app } from '@/lib/firebase';

export async function POST(request: Request) {
  try {
    const db = getFirestore(app);
    const body = await request.json();
    const { userId, fullName, societyName, address, city, state, pincode, flatNumber, residencyType, role } = body;

    if (!userId || !fullName || !societyName || !flatNumber) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    await setDoc(doc(db, "users", userId), {
      fullName,
      societyName,
      address,
      city,
      state,
      pincode,
      flatNumber,
      residencyType,
      role: role || 'resident',
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({ message: 'Profile created successfully' }, { status: 201 });
  } catch (error) {
    console.error('Error creating profile:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
