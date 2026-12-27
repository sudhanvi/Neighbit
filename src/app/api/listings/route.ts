import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile, toAuthErrorResponse } from '@/lib/auth-utils';
import { z } from 'zod';

const createListingSchema = z.object({
  name: z.string().trim().min(2).max(120),
  price: z.coerce.number().finite().nonnegative().max(10_000_000),
  description: z.string().trim().max(3000).default(''),
}).strict();

export async function POST(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile();
    if (profile.role !== 'vendor') return NextResponse.json({ error: 'Vendor access required' }, { status: 403 });

    const parsed = createListingSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid listing data', details: parsed.error.flatten() }, { status: 400 });
    }

    const listingRef = adminDb.collection('listings').doc();
    await listingRef.create({
      ...parsed.data,
      userId: profile.id,
      societyId: profile.societyId,
      status: 'Active',
      createdAt: new Date().toISOString(),
    });
    return NextResponse.json({ message: 'Listing created', id: listingRef.id }, { status: 201 });
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to create listing' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile();
    const { searchParams } = new URL(request.url);
    const requestedUserId = searchParams.get('userId');
    if (requestedUserId && requestedUserId !== profile.id && profile.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const vendorId = requestedUserId ?? profile.id;
    const snapshot = await adminDb.collection('listings')
      .where('userId', '==', vendorId)
      .where('societyId', '==', profile.societyId)
      .orderBy('createdAt', 'desc')
      .limit(100).get();

    return NextResponse.json(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to fetch listings' }, { status: 500 });
  }
}
