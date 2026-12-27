import { getApps, initializeApp, cert, type App, type ServiceAccount } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

function getAdminApp(): App {
  const existing = getApps().find((app) => app.name === 'adminApp');
  if (existing) return existing;

  const projectId = process.env.FIREBASE_PROJECT_ID || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');

  // Prefer an explicit service account when configured. Otherwise use the
  // platform's Application Default Credentials (Firebase App Hosting / GCP).
  // This also lets CI compile the app without production secrets.
  if (clientEmail || privateKey) {
    if (!projectId || !clientEmail || !privateKey) {
      throw new Error('Incomplete Firebase Admin credentials. Configure FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL and FIREBASE_PRIVATE_KEY together.');
    }
    const serviceAccount: ServiceAccount = { projectId, clientEmail, privateKey };
    return initializeApp({ credential: cert(serviceAccount), projectId }, 'adminApp');
  }

  return initializeApp(projectId ? { projectId } : {}, 'adminApp');
}

const adminApp = getAdminApp();
const adminAuth = getAuth(adminApp);
const adminDb = getFirestore(adminApp);

export { adminApp, adminAuth, adminDb };
