import { NextResponse } from 'next/server';
import { collection, addDoc, getDocs, query, where, orderBy, doc, getDoc } from 'firebase/firestore';
import { adminDb, adminAuth } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile } from '@/lib/auth-utils';

// POST: Create a new notice and fan-out notifications to all residents
export async function POST(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile();
    if (profile.role !== 'admin') {
        return NextResponse.json({ error: 'Unauthorized: Admin access required' }, { status: 403 });
    }
    const body = await request.json();
    const { author, title, content } = body;
    if (!author || !title || !content) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const noticeRef = await addDoc(collection(adminDb, "notices"), {
      userId: profile.id, author, societyName: profile.societyName, title, content,
      date: new Date().toISOString(),
    });

    // --- Fan-out Notification Logic ---
    const usersRef = collection(adminDb, "users");
    const q = query(usersRef, where("societyId", "==", profile.societyId));
    const usersSnapshot = await getDocs(q);

    const notificationPromises = usersSnapshot.docs.map(userDoc => {
        const userId = userDoc.id;
        const userNotificationsRef = collection(adminDb, "users", userId, "notifications");
        return addDoc(userNotificationsRef, {
            message: `New notice posted: "${title}"`,
            href: `/notices`,
            isRead: false,
            createdAt: new Date().toISOString(),
        });
    });
    await Promise.all(notificationPromises);
    // --- End of Notification Logic ---

    return NextResponse.json({ message: 'Notice published successfully', id: noticeRef.id }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
// ... GET function remains the same
