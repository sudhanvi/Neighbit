import { NextResponse } from 'next/server';
import { adminAuth, adminDb } from '@/lib/firebase/admin';
import { logger } from '@/lib/logger';
import { verifyAuthAndGetProfile, toAuthErrorResponse } from '@/lib/auth-utils';
import { createProfileSchema } from '@/lib/schemas';

export async function POST(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile().catch(async (error) => {
      // First-time users have a valid Firebase identity but no application profile yet.
      // Verify the bearer token here; do not accept a client-provided userId.
      const authorization = request.headers.get('authorization');
      const token = authorization?.match(/^Bearer\s+(.+)$/i)?.[1];
      if (!token) throw error;
      try {
        await adminAuth.verifyIdToken(token);
      } catch {
        throw error;
      }
      return null;
    });

    if (profile) {
      return NextResponse.json({ error: 'Profile already exists' }, { status: 409 });
    }

    const authorization = request.headers.get('authorization')!;
    const token = authorization.match(/^Bearer\s+(.+)$/i)![1];
    const decodedToken = await adminAuth.verifyIdToken(token);

    const body = await request.json();
    const validation = createProfileSchema.omit({ userId: true }).safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid input data', details: validation.error.flatten() },
        { status: 400 },
      );
    }

    const { societyName, address, city, state, pincode, ...profileData } = validation.data;
    const normalizedSocietyName = societyName.trim();
    const societies = adminDb.collection('societies');
    const existing = await societies.where('normalizedName', '==', normalizedSocietyName.toLowerCase()).limit(1).get();

    // New societies are created without implicitly granting administrative privileges.
    // Initial admin assignment must be handled by a trusted invitation/provisioning flow.
    let societyId: string;
    if (existing.empty) {
      const society = await societies.add({
        name: normalizedSocietyName,
        normalizedName: normalizedSocietyName.toLowerCase(),
        address: address.trim(),
        city: city.trim(),
        state: state.trim(),
        pincode,
        createdAt: new Date().toISOString(),
      });
      societyId = society.id;
    } else {
      societyId = existing.docs[0].id;
    }

    const userRef = adminDb.collection('users').doc(decodedToken.uid);
    await adminDb.runTransaction(async (transaction) => {
      const current = await transaction.get(userRef);
      if (current.exists) {
        throw new Error('PROFILE_ALREADY_EXISTS');
      }
      transaction.create(userRef, {
        ...profileData,
        id: decodedToken.uid,
        societyId,
        societyName: normalizedSocietyName,
        role: 'resident',
        createdAt: new Date().toISOString(),
      });
    });

    logger.info('Profile created', { userId: decodedToken.uid, societyId });
    return NextResponse.json({ message: 'Profile created successfully' }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === 'PROFILE_ALREADY_EXISTS') {
      return NextResponse.json({ error: 'Profile already exists' }, { status: 409 });
    }
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    logger.error('Profile creation failed', { error: error instanceof Error ? error.message : 'Unknown error' });
    return NextResponse.json({ error: 'Unable to create profile' }, { status: 500 });
  }
}
