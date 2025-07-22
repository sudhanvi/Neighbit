import { NextResponse } from 'next/server';
import { doc, setDoc } from 'firebase/firestore';
import { adminDb } from '@/lib/firebase/admin';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, ...profileData } = body;

    if (!userId) {
      console.error("API Error: Missing userId in request body.");
      return NextResponse.json({ error: 'User ID is missing from the request.' }, { status: 400 });
    }
    
    if (!profileData.fullName || !profileData.societyName || !profileData.flatNumber) {
      console.error("API Error: Missing required profile fields.", profileData);
      return NextResponse.json({ error: 'Missing required fields like Full Name, Society, or Flat Number.' }, { status: 400 });
    }

    console.log(`Attempting to create profile for userId: ${userId}`);
    
    await setDoc(doc(adminDb, "users", userId), {
      ...profileData,
      createdAt: new Date().toISOString(),
    });

    console.log(`Successfully created profile for userId: ${userId}`);
    return NextResponse.json({ message: 'Profile created successfully' }, { status: 201 });

  } catch (error: any) {
    // Log the detailed error on the server
    console.error('--- DETAILED FIREBASE ERROR ---');
    console.error(`Error Code: ${error.code}`);
    console.error(`Error Message: ${error.message}`);
    console.error('-----------------------------');
    return NextResponse.json({ error: 'Internal Server Error. Check server logs for details.' }, { status: 500 });
  }
}
