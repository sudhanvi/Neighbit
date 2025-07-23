import { NextResponse } from 'next/server';
import { collection, addDoc, getDocs, query, where, orderBy, doc, runTransaction } from 'firebase/firestore';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile } from '@/lib/auth-utils';

// ... (GET function remains the same)

// POST: Submit a new review for a vendor (SECURED - Resident only)
export async function POST(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile();
    if (profile.role !== 'resident' && profile.role !== 'admin') {
        return NextResponse.json({ error: 'Only residents can post reviews' }, { status: 403 });
    }

    const body = await request.json();
    const { vendorId, rating, comment } = body;
    if (!vendorId || !rating || !comment) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const reviewRef = collection(adminDb, "vendors", vendorId, "reviews");
    await addDoc(reviewRef, {
      vendorId, rating, comment,
      userId: profile.id,
      residentName: profile.fullName,
      createdAt: new Date().toISOString(),
    });

    const vendorRef = doc(adminDb, "vendors", vendorId);
    await runTransaction(adminDb, async (transaction) => {
        const vendorDoc = await transaction.get(vendorRef);
        if (!vendorDoc.exists()) { throw "Vendor does not exist!"; }
        const oldRating = vendorDoc.data().rating || 0;
        const oldReviewCount = vendorDoc.data().reviewCount || 0;
        const newReviewCount = oldReviewCount + 1;
        const newTotalRating = (oldRating * oldReviewCount) + rating;
        const newAverageRating = newTotalRating / newReviewCount;
        transaction.update(vendorRef, { rating: newAverageRating, reviewCount: newReviewCount });
    });

    return NextResponse.json({ message: 'Review submitted successfully' }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
