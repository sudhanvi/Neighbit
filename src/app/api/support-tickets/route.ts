import { NextResponse } from 'next/server';
import { collection, addDoc } from 'firebase/firestore';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile } from '@/lib/auth-utils';

// POST: Create a new support ticket
export async function POST(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile();
    const body = await request.json();
    const { subject, message } = body;

    if (!subject || !message) {
      return NextResponse.json({ error: 'Subject and message are required' }, { status: 400 });
    }

    await addDoc(collection(adminDb, "supportTickets"), {
      userId: profile.id,
      userFullName: profile.fullName,
      userFlatNumber: profile.flatNumber,
      societyName: profile.societyName,
      subject,
      message,
      status: 'Open',
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({ message: 'Support ticket created successfully' }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
