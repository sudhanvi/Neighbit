import { NextResponse } from 'next/server';
import { collection, getDocs, query, where, orderBy } from 'firebase/firestore';
import { adminDb } from '@/lib/firebase/admin';

// A simplified type for the directory view
interface Resident {
    id: string;
    fullName: string;
    flatNumber: string;
    residencyType: 'owner' | 'tenant';
    role: 'resident' | 'admin';
}

// GET: Fetch all residents for a given society
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const societyName = searchParams.get('societyName');
        if (!societyName) {
            return NextResponse.json({ error: 'Society name is required' }, { status: 400 });
        }
        const usersRef = collection(adminDb, "users");
        const q = query(usersRef, where("societyName", "==", societyName), orderBy("flatNumber", "asc"));
        const querySnapshot = await getDocs(q);
        const residents: Resident[] = [];
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            residents.push({ 
                id: doc.id, 
                fullName: data.fullName,
                flatNumber: data.flatNumber,
                residencyType: data.residencyType,
                role: data.role
            });
        });
        return NextResponse.json(residents, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
