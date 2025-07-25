import { NextResponse } from 'next/server';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile } from '@/lib/auth-utils';

// GET: Fetch a single user's profile by their ID
export async function GET(request: Request, { params }: { params: { userId: string } }) {
  try {
    const userId = params.userId;
    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }
    const userDocRef = adminDb.collection("users").doc(userId);
    const userDoc = await userDocRef.get();
    if (!userDoc.exists) {
      return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
    }
    return NextResponse.json({ id: userDoc.id, ...userDoc.data() }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// PATCH: Update a user's profile (SECURED)
export async function PATCH(request: Request, { params }: { params: { userId: string } }) {
    try {
        const profile = await verifyAuthAndGetProfile();
        const userIdToUpdate = params.userId;
        const body = await request.json();

        // Security Check: A user can only update their own profile, unless they are an admin.
        if (profile.role !== 'admin' && profile.id !== userIdToUpdate) {
            return NextResponse.json({ error: 'Forbidden: You can only update your own profile.' }, { status: 403 });
        }

        const userDocRef = adminDb.collection("users").doc(userIdToUpdate);
        
        // Admins can change roles, residents can change their own details
        if (profile.role === 'admin' && body.role) {
            await userDocRef.update({ role: body.role });
        } else {
            const { fullName, flatNumber } = body;
            await userDocRef.update({ fullName, flatNumber });
        }

        return NextResponse.json({ message: 'Profile updated successfully' }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
