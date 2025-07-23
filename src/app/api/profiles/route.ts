import { NextResponse } from 'next/server';
import { doc, setDoc, addDoc, collection, query, where, getDocs, limit } from 'firebase/firestore';
import { adminDb } from '@/lib/firebase/admin';
import { logger } from '@/lib/logger';
import { profileSchema } from '@/lib/schemas'; // <-- NEW IMPORT

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // --- Server-Side Validation ---
    const validationResult = profileSchema.safeParse(body);
    if (!validationResult.success) {
        return NextResponse.json({ error: 'Invalid input data.', details: validationResult.error.flatten() }, { status: 400 });
    }
    // --- End of Validation ---

    const { userId, societyId, ...profileData } = validationResult.data;
    
    // This logic assumes societyId is already determined.
    // In a full implementation, you might create or find the society here.

    await setDoc(doc(adminDb, "users", userId), {
      ...profileData,
      societyId,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({ message: 'Profile created successfully' }, { status: 201 });
  } catch (error: any) {
    logger.error('API: Create Profile - Unhandled exception', { errorMessage: error.message });
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}
