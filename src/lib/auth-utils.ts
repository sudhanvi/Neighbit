import { headers } from 'next/headers';
import { adminAuth, adminDb } from '@/lib/firebase/admin';
import { doc, getDoc } from 'firebase-admin/firestore';
import type { UserProfile } from './types';

export async function verifyAuthAndGetProfile(): Promise<UserProfile> {
    const headersList = headers();
    const authorization = headersList.get('authorization');

    if (!authorization || !authorization.startsWith('Bearer ')) {
        throw new Error('Authorization header is missing or invalid.');
    }

    const token = authorization.split('Bearer ')[1];
    const decodedToken = await adminAuth.verifyIdToken(token);
    const userId = decodedToken.uid;

    const userProfileRef = adminDb.collection('users').doc(userId);
    const userDoc = await userProfileRef.get();

    if (!userDoc.exists) {
        throw new Error('User profile not found in database.');
    }

    return { id: userDoc.id, ...userDoc.data() } as UserProfile;
}
