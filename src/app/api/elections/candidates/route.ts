import { NextResponse } from 'next/server';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { adminDb } from '@/lib/firebase/admin';

// GET: Fetch all candidates for a specific election
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const electionId = searchParams.get('electionId');

        if (!electionId) {
            return NextResponse.json({ error: 'Election ID is required' }, { status: 400 });
        }

        const candidatesRef = collection(adminDb, "elections", electionId, "candidates");
        const q = query(candidatesRef, orderBy("nominationDate", "asc"));
        
        const querySnapshot = await getDocs(q);
        const candidates: object[] = [];
        querySnapshot.forEach((doc) => {
            candidates.push({ id: doc.id, ...doc.data() });
        });

        return NextResponse.json(candidates, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
