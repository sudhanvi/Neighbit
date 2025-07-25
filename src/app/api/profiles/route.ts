import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';
import { logger } from '@/lib/logger';
import { createProfileSchema } from '@/lib/schemas';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    logger.info('API: Create Profile - Received request', { body });

    const validationResult = createProfileSchema.safeParse(body);
    if (!validationResult.success) {
        logger.warn('API: Create Profile - Validation failed', { errors: validationResult.error.flatten() });
        return NextResponse.json({ error: 'Invalid input data.', details: validationResult.error.flatten() }, { status: 400 });
    }
    
    const { userId, societyName, address, city, state, pincode, ...profileData } = validationResult.data;

    let societyId = '';
    let userRole: 'resident' | 'admin' = 'resident';
    
    const societiesRef = adminDb.collection("societies");
    const q = societiesRef.where("name", "==", societyName).limit(1);
    const querySnapshot = await q.get();

    if (querySnapshot.empty) {
        const newSocietyDoc = await societiesRef.add({ name: societyName, address, city, state, pincode, createdAt: new Date().toISOString() });
        societyId = newSocietyDoc.id;
        userRole = 'admin';
    } else {
        societyId = querySnapshot.docs[0].id;
    }

    const userDocRef = adminDb.collection("users").doc(userId);
    await userDocRef.set({
      ...profileData,
      id: userId,
      societyId,
      societyName,
      role: userRole,
      createdAt: new Date().toISOString(),
    });

    logger.info('API: Create Profile - Success', { userId, societyId, role: userRole });
    return NextResponse.json({ message: 'Profile created successfully' }, { status: 201 });
  } catch (error: any) {
    logger.error('API: Create Profile - Unhandled exception', { errorMessage: error.message, stack: error.stack });
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}
