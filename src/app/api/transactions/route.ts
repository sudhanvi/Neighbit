import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile, toAuthErrorResponse } from '@/lib/auth-utils';
import { z } from 'zod';

const orderSchema = z.object({
  items: z.array(z.object({
    id: z.string().min(1),
    quantity: z.number().int().min(1).max(50),
  }).strict()).min(1).max(50),
}).strict();

export async function POST(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile();
    if (profile.role !== 'resident') {
      return NextResponse.json({ error: 'Only residents can place orders' }, { status: 403 });
    }

    const parsed = orderSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid cart payload', details: parsed.error.flatten() }, { status: 400 });
    }

    const listingRefs = parsed.data.items.map(({ id }) => adminDb.collection('listings').doc(id));
    const listings = await adminDb.getAll(...listingRefs);
    const normalizedItems = listings.map((listing, index) => {
      if (!listing.exists) throw new Error('LISTING_NOT_FOUND');
      const data = listing.data()!;
      if (data.societyId && data.societyId !== profile.societyId) throw new Error('LISTING_NOT_AVAILABLE');
      if (data.status && data.status !== 'Active') throw new Error('LISTING_NOT_AVAILABLE');
      const quantity = parsed.data.items[index].quantity;
      const price = Number(data.price);
      if (!Number.isFinite(price) || price < 0) throw new Error('INVALID_LISTING_PRICE');
      return {
        listingId: listing.id,
        listingName: String(data.name ?? data.title ?? 'Item'),
        vendorUserId: String(data.vendorUserId ?? data.userId ?? ''),
        quantity,
        unitAmount: price,
        amount: Math.round(price * quantity * 100) / 100,
      };
    });

    // This endpoint records an order as pending only. Payment must be confirmed by
    // a verified payment-provider webhook before any transaction is marked completed.
    const batch = adminDb.batch();
    const orderRef = adminDb.collection('orders').doc();
    const createdAt = new Date().toISOString();
    batch.create(orderRef, {
      residentUserId: profile.id,
      societyId: profile.societyId,
      items: normalizedItems,
      amount: normalizedItems.reduce<number>((sum, item) => sum + item.amount, 0),
      currency: 'INR',
      status: 'PendingPayment',
      createdAt,
    });
    await batch.commit();

    return NextResponse.json({ message: 'Order created; payment pending', orderId: orderRef.id }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === 'LISTING_NOT_FOUND') {
      return NextResponse.json({ error: 'One or more listings could not be found' }, { status: 404 });
    }
    if (error instanceof Error && error.message === 'LISTING_NOT_AVAILABLE') {
      return NextResponse.json({ error: 'One or more listings are not available to this society' }, { status: 409 });
    }
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to create order' }, { status: 500 });
  }
}
