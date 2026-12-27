import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile, toAuthErrorResponse } from '@/lib/auth-utils';
import { z } from 'zod';

const reviewSchema = z.object({
  vendorId: z.string().min(1),
  rating: z.number().int().min(1).max(5),
  comment: z.string().trim().min(3).max(2000),
}).strict();

export async function GET(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile();
    const vendorId = new URL(request.url).searchParams.get('vendorId');
    if (!vendorId) return NextResponse.json({ error: 'Vendor ID is required' }, { status: 400 });
    const vendor = await adminDb.collection('vendors').doc(vendorId).get();
    if (!vendor.exists || vendor.data()?.societyId !== profile.societyId) return NextResponse.json({ error: 'Vendor not found' }, { status: 404 });
    const snapshot = await vendor.ref.collection('reviews').orderBy('createdAt', 'desc').limit(100).get();
    return NextResponse.json(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to fetch reviews' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile();
    if (profile.role !== 'resident') return NextResponse.json({ error: 'Only residents can post reviews' }, { status: 403 });
    const parsed = reviewSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: 'Invalid review', details: parsed.error.flatten() }, { status: 400 });

    const vendorRef = adminDb.collection('vendors').doc(parsed.data.vendorId);
    const reviewRef = vendorRef.collection('reviews').doc(profile.id);
    await adminDb.runTransaction(async (transaction) => {
      const [vendorDoc, existingReview] = await Promise.all([transaction.get(vendorRef), transaction.get(reviewRef)]);
      if (!vendorDoc.exists || vendorDoc.data()?.societyId !== profile.societyId) throw new Error('VENDOR_NOT_FOUND');
      if (existingReview.exists) throw new Error('REVIEW_EXISTS');
      const vendor = vendorDoc.data()!;
      const count = Number(vendor.reviewCount) || 0;
      const average = Number(vendor.rating) || 0;
      const nextCount = count + 1;
      transaction.create(reviewRef, {
        vendorId: vendorRef.id,
        userId: profile.id,
        residentName: profile.fullName,
        rating: parsed.data.rating,
        comment: parsed.data.comment,
        createdAt: new Date().toISOString(),
      });
      transaction.update(vendorRef, {
        rating: ((average * count) + parsed.data.rating) / nextCount,
        reviewCount: nextCount,
      });
    });
    return NextResponse.json({ message: 'Review submitted successfully' }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === 'VENDOR_NOT_FOUND') return NextResponse.json({ error: 'Vendor not found' }, { status: 404 });
    if (error instanceof Error && error.message === 'REVIEW_EXISTS') return NextResponse.json({ error: 'You have already reviewed this vendor' }, { status: 409 });
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to submit review' }, { status: 500 });
  }
}
