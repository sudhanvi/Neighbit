import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';
import { z } from 'zod';

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const rawName = url.searchParams.get('name')?.trim();

    if (!rawName || rawName.length < 2 || rawName.length > 80) {
      return NextResponse.json({ error: 'A name query between 2 and 80 characters is required' }, { status: 400 });
    }

    const name = rawName.toLowerCase();
    const snapshot = await adminDb.collection('societies')
      .orderBy('normalizedName')
      .startAt(name)
      .endAt(name + '\uf8ff')
      .limit(10)
      .get();

    return NextResponse.json(snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        name: data.name,
        city: data.city,
        state: data.state,
        pincode: data.pincode,
      };
    }));
  } catch {
    return NextResponse.json({ error: 'Unable to search societies' }, { status: 500 });
  }
}
