import { NextResponse } from 'next/server';
import { getFirestore, collection, getDocs, query, where, orderBy } from 'firebase/firestore';
import { app } from '@/lib/firebase';

const db = getFirestore(app);

// GET: Fetch all residents for a given society
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const societyName = searchParams.get('societyName');

        if (!societyName) {
            return NextResponse.json({ error: 'Society name is required' }, { status: 400 });
        }

        const usersRef = collection(db, "users");
        // Create a query to find all users belonging to the specified society
        const q = query(
            usersRef, 
            where("societyName", "==", societyName),
            orderBy("flatNumber", "asc") // Order by flat number
        );

        const querySnapshot = await getDocs(q);
        const residents: object[] = [];
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            // We only return non-sensitive data to the client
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
        console.error('Error fetching residents:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
