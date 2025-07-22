import { NextResponse } from 'next/server';
import { doc, setDoc } from 'firebase/firestore';
import { adminDb } from '@/lib/firebase/admin';
import { logger } from '@/lib/logger';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, ...profileData } = body;

    if (!userId) {
      logger.warn('API: Create Profile - Missing userId', { body });
      return NextResponse.json({ error: 'User ID is missing from the request.' }, { status: 400 });
    }
    
    if (!profileData.fullName || !profileData.societyName || !profileData.flatNumber) {
        logger.warn('API: Create Profile - Missing required fields', { userId, profileData });
        return NextResponse.json({ error: 'Missing required fields like Full Name, Society, or Flat Number.' }, { status: 400 });
    }

    logger.info(`API: Attempting to create profile`, { userId });
    
    await setDoc(doc(adminDb, "users", userId), {
      ...profileData,
      createdAt: new Date().toISOString(),
    });

    logger.info(`API: Successfully created profile`, { userId });
    return NextResponse.json({ message: 'Profile created successfully' }, { status: 201 });

  } catch (error: any) {
    logger.error('API: Create Profile - Unhandled exception', { 
        errorMessage: error.message,
        errorCode: error.code,
        stack: error.stack,
    });
    return NextResponse.json({ error: 'Internal Server Error. The issue has been logged.' }, { status: 500 });
  }
}
