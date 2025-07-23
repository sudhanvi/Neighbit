import { NextResponse } from 'next/server';
import { collection, addDoc, getDocs, query, where, orderBy } from 'firebase/firestore';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile } from '@/lib/auth-utils';

// POST: Check-in a new visitor (SECURED - Security/Admin only)
export async function POST(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile();
    if (profile.role !== 'security' && profile.role !== 'admin') {
        return NextResponse.json({ error: 'Unauthorized: Security or Admin access required' }, { status: 403 });
    }

    const body = await request.json();
    const { visitorName, flatNumber, vehicleNumber } = body;
    if (!visitorName || !flatNumber) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const visitorRef = await addDoc(collection(adminDb, "visitors"), {
      visitorName, flatNumber, vehicleNumber: vehicleNumber || 'N/A', 
      societyName: profile.societyName,
      checkInTime: new Date().toISOString(),
      status: 'Pending',
    });

    // Notify the specific resident
    const usersRef = collection(adminDb, "users");
    const q = query(usersRef, where("societyName", "==", profile.societyName), where("flatNumber", "==", flatNumber));
    const usersSnapshot = await getDocs(q);
    if (!usersSnapshot.empty) {
        const residentId = usersSnapshot.docs[0].id;
        const userNotificationsRef = collection(adminDb, "users", residentId, "notifications");
        await addDoc(userNotificationsRef, {
            message: `${visitorName} is at the gate waiting for your approval.`,
            href: `/dashboard`, isRead: false, createdAt: new Date().toISOString(),
        });
    }

    return NextResponse.json({ message: 'Visitor pending approval', id: visitorRef.id }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

// ... GET function can be further secured if needed
