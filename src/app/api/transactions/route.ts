import { NextResponse } from 'next/server';
import { collection, addDoc } from 'firebase/firestore';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile } from '@/lib/auth-utils';

// POST: Create a new transaction (placeholder for a real payment flow)
export async function POST(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile();
    if (profile.role !== 'resident') {
        return NextResponse.json({ error: 'Only residents can make purchases' }, { status: 403 });
    }

    const body = await request.json();
    const { items } = body; // items would be an array of cart items

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'Cart items are required' }, { status: 400 });
    }

    // In a real app, you would process payment here with Razorpay.
    // For now, we'll just create transaction documents in Firestore.
    for (const item of items) {
        await addDoc(collection(adminDb, "transactions"), {
            residentUserId: profile.id,
            vendorUserId: item.vendorUserId, // Assumes item in cart has this
            listingId: item.id,
            listingName: item.name,
            amount: item.price * item.quantity,
            status: 'Completed',
            date: new Date().toISOString(),
        });
    }

    return NextResponse.json({ message: 'Order placed successfully' }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
