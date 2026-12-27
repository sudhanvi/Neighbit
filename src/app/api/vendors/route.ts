import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile, toAuthErrorResponse } from '@/lib/auth-utils';
import { z } from 'zod';

const vendorSchema = z.object({
  businessName: z.string().trim().min(2).max(120),
  category: z.string().trim().min(2).max(80),
  phone: z.string().trim().min(7).max(20),
  description: z.string().trim().max(2000).default(''),
}).strict();

export async function POST(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile();
    if (profile.role !== 'vendor') return NextResponse.json({ error: 'Vendor access required' }, { status: 403 });
    const existing = await adminDb.collection('vendors').where('userId', '==', profile.id).limit(1).get();
    if (!existing.empty) return NextResponse.json({ error: 'A vendor profile already exists for this account' }, { status: 409 });

    const parsed = vendorSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: 'Invalid vendor details', details: parsed.error.flatten() }, { status: 400 });
    const ref = adminDb.collection('vendors').doc();
    await ref.create({
      userId: profile.id,
      societyId: profile.societyId,
      name: parsed.data.businessName,
      category: parsed.data.category,
      phone: parsed.data.phone,
      description: parsed.data.description,
      isVerified: false,
      rating: 0,
      reviewCount: 0,
      image: 'https://placehold.co/400x300.png',
      createdAt: new Date().toISOString(),
    });
    return NextResponse.json({ message: 'Vendor profile created', id: ref.id }, { status: 201 });
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to create vendor profile' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const profile = await verifyAuthAndGetProfile();
    const snapshot = await adminDb.collection('vendors').where('societyId', '==', profile.societyId).get();
    return NextResponse.json(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to fetch vendors' }, { status: 500 });
  }
}
