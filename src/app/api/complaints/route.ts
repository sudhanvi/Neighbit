import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';
import { verifyAuthAndGetProfile, toAuthErrorResponse } from '@/lib/auth-utils';
import { z } from 'zod';

const createComplaintSchema = z.object({
  title: z.string().trim().min(3).max(120),
  description: z.string().trim().min(10).max(5000),
  category: z.enum(['Water', 'Electricity', 'Maintenance', 'Security', 'Parking', 'Garbage', 'Pest Control', 'Other']),
}).strict();

export async function POST(request: Request) {
  try {
    const profile = await verifyAuthAndGetProfile();
    if (profile.role !== 'resident') return NextResponse.json({ error: 'Only residents can create complaints' }, { status: 403 });
    const parsed = createComplaintSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: 'Invalid complaint data', details: parsed.error.flatten() }, { status: 400 });

    const createdAt = new Date().toISOString();
    const complaintRef = adminDb.collection('societies').doc(profile.societyId).collection('complaints').doc();
    await complaintRef.create({
      userId: profile.id,
      residentName: profile.fullName,
      flatNumber: profile.flatNumber,
      ...parsed.data,
      status: 'Pending',
      date: createdAt,
      createdAt,
    });
    return NextResponse.json({ message: 'Complaint filed successfully', id: complaintRef.id }, { status: 201 });
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to create complaint' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const profile = await verifyAuthAndGetProfile();
    const collectionRef = adminDb.collection('societies').doc(profile.societyId).collection('complaints');
    const query = profile.role === 'admin'
      ? collectionRef.orderBy('createdAt', 'desc')
      : collectionRef.where('userId', '==', profile.id).orderBy('createdAt', 'desc');
    const snapshot = await query.limit(100).get();
    return NextResponse.json(snapshot.docs.map((doc) => {
      const data = doc.data();
      return { id: doc.id, ...data, date: data.date ?? data.createdAt };
    }));
  } catch (error) {
    const authResponse = toAuthErrorResponse(error);
    if (authResponse) return authResponse;
    return NextResponse.json({ error: 'Unable to fetch complaints' }, { status: 500 });
  }
}
