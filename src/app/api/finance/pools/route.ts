import { NextResponse } from 'next/server';
import { collection, addDoc, getDocs, query, where, orderBy, doc, getDoc } from 'firebase/firestore';
import { adminDb, adminAuth } from '@/lib/firebase/admin';
import { headers } from 'next/headers';
import type { FinancialPool } from '@/lib/types';

// GET: Fetch all financial pools for a society
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const societyName = searchParams.get('societyName');
        if (!societyName) {
            return NextResponse.json({ error: 'Society name is required' }, { status: 400 });
        }
        const poolsRef = collection(adminDb, "financialPools");
        const q = query(poolsRef, where("societyName", "==", societyName), orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);
        const pools: FinancialPool[] = [];
        querySnapshot.forEach((doc) => {
            pools.push({ id: doc.id, ...doc.data() } as FinancialPool);
        });
        return NextResponse.json(pools, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

// POST: Create a new financial pool (Admin only)
export async function POST(request: Request) {
  try {
    const headersList = headers();
    const authorization = headersList.get('authorization');
    if (!authorization || !authorization.startsWith('Bearer ')) {
        return NextResponse.json({ error: 'Authorization header required' }, { status: 401 });
    }
    const token = authorization.split('Bearer ')[1];
    const decodedToken = await adminAuth.verifyIdToken(token);
    const userId = decodedToken.uid;
    const userProfileRef = doc(adminDb, "users", userId);
    const userDoc = await getDoc(userProfileRef);
    if (!userDoc.exists() || userDoc.data()?.role !== 'admin') {
        return NextResponse.json({ error: 'Unauthorized: Admin access required' }, { status: 403 });
    }
    const body = await request.json();
    const { name, description, societyName, goalAmount } = body;
    if (!name || !societyName) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    const docRef = await addDoc(collection(adminDb, "financialPools"), {
      name, description, societyName, goalAmount: goalAmount || 0, totalCollected: 0, totalSpent: 0,
      createdAt: new Date().toISOString(), createdBy: userId,
    });
    return NextResponse.json({ message: 'Financial pool created', id: docRef.id }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
