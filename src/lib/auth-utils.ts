import { headers } from 'next/headers';
import { NextResponse } from 'next/server';
import { adminAuth, adminDb } from '@/lib/firebase/admin';
import type { UserProfile } from './types';

export class AuthenticationError extends Error {
  constructor(message = 'Authentication required') {
    super(message);
    this.name = 'AuthenticationError';
  }
}

export class AuthorizationError extends Error {
  constructor(message = 'You do not have permission to perform this action') {
    super(message);
    this.name = 'AuthorizationError';
  }
}

export async function verifyAuthAndGetProfile(): Promise<UserProfile> {
  const headersList = await headers();
  const authorization = headersList.get('authorization');
  const match = authorization?.match(/^Bearer\s+(.+)$/i);

  if (!match) {
    throw new AuthenticationError();
  }

  let decodedToken;
  try {
    decodedToken = await adminAuth.verifyIdToken(match[1]);
  } catch {
    throw new AuthenticationError('Invalid or expired authentication token');
  }

  const userDoc = await adminDb.collection('users').doc(decodedToken.uid).get();
  if (!userDoc.exists) {
    throw new AuthenticationError('User profile not found');
  }

  return { id: userDoc.id, ...userDoc.data() } as UserProfile;
}

export function toAuthErrorResponse(error: unknown) {
  if (error instanceof AuthenticationError) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
  if (error instanceof AuthorizationError) {
    return NextResponse.json({ error: error.message }, { status: 403 });
  }
  return null;
}
