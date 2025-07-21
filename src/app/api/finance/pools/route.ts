import { NextResponse } from 'next/server';
import { getFirestore, collection, addDoc, getDocs, query, where, orderBy } from 'firebase/firestore';
import { app } from '@/lib/firebase';

const db = getFirestore(app);

// GET: Fetch all financial pools for a society
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const societyName = searchParams.get('societyName');

        if (!societyName) {
            return NextResponse.json({ error: 'Society name is required' }, { status: 400 });
        }

        const poolsRef = collection(db, "financialPools");
        const q = query(poolsRef, where("societyName", "==", societyName), orderBy("createdAt", "desc"));

        const querySnapshot = await getDocs(q);
        const pools: object[] = [];
        querySnapshot.forEach((doc) => {
            pools.push({ id: doc.id, ...doc.data() });
        });

        return NextResponse.json(pools, { status: 200 });
    } catch (error) {
        console.error('Error fetching financial pools:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

// POST: Create a new financial pool (Admin only)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, description, societyName, goalAmount } = body;

    // TODO: Add admin role verification here

    if (!name || !societyName) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const docRef = await addDoc(collection(db, "financialPools"), {
      name,
      description,
      societyName,
      goalAmount: goalAmount || 0,
      totalCollected: 0,
      totalSpent: 0,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({ message: 'Financial pool created', id: docRef.id }, { status: 201 });
  } catch (error) {
    console.error('Error creating financial pool:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
