import { NextResponse } from 'next/server';
import { collection, getDocs, query, where, limit } from 'firebase/firestore';
import { adminDb } from '@/lib/firebase/admin';

// GET: Search for societies by name
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const name = searchParams.get('name');

        if (!name) {
            return NextResponse.json({ error: 'Name query parameter is required' }, { status: 400 });
        }

        const societiesRef = collection(adminDb, "societies");
        const q = query(
            societiesRef, 
            where("name", ">=", name),
            where("name", "<=", name + '\uf8ff'), // Firestore prefix search
            limit(10)
        );

        const querySnapshot = await getDocs(q);
        const societies: object[] = [];
        querySnapshot.forEach((doc) => {
            societies.push({ id: doc.id, ...doc.data() });
        });

        return NextResponse.json(societies, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
