import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import {
  getAuth,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  type Auth,
  type User,
} from "firebase/auth";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getFirestore,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  type Firestore,
  type Timestamp,
} from "firebase/firestore";

export const LEAD_STATUS_OPTIONS = [
  "New",
  "Contacted",
  "Demo Scheduled",
  "Proposal Sent",
  "Won",
  "Closed",
] as const;

export type LeadStatus = (typeof LEAD_STATUS_OPTIONS)[number];

export interface LeadRecord {
  id: string;
  leadRef: string;
  name: string;
  phone: string;
  businessType: string;
  budgetRange: string;
  details: string;
  status: LeadStatus;
  notes: string;
  source: "website-form" | "admin-manual";
  createdAtMs: number;
}

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

export function isFirebaseConfigured(): boolean {
  return Boolean(
    firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.appId
  );
}

function getFirebaseApp(): FirebaseApp {
  if (!isFirebaseConfigured()) {
    throw new Error(
      "Firebase Web SDK environment variables (NEXT_PUBLIC_FIREBASE_*) are not configured."
    );
  }
  return getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
}

export function getFirebaseAuthClient(): Auth {
  return getAuth(getFirebaseApp());
}

export function getFirebaseDbClient(): Firestore {
  return getFirestore(getFirebaseApp());
}

export function getAllowedAdminEmails(): string[] {
  const raw = process.env.NEXT_PUBLIC_ADMIN_EMAILS || "official@setusolution.in";
  return raw
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export function isAuthorizedAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  const allowlist = getAllowedAdminEmails();
  return allowlist.includes(email.trim().toLowerCase());
}

export async function adminSignIn(email: string, password: string): Promise<User> {
  const auth = getFirebaseAuthClient();
  const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
  if (!isAuthorizedAdminEmail(credential.user.email)) {
    await signOut(auth);
    throw new Error("This account is not authorized to access the Setu Solution admin dashboard.");
  }
  return credential.user;
}

export async function adminSignOut(): Promise<void> {
  if (!isFirebaseConfigured()) return;
  const auth = getFirebaseAuthClient();
  await signOut(auth);
}

export async function sendAdminPasswordReset(email: string): Promise<void> {
  const auth = getFirebaseAuthClient();
  await sendPasswordResetEmail(auth, email.trim());
}

export function subscribeAuthState(callback: (user: User | null) => void): () => void {
  if (!isFirebaseConfigured()) {
    callback(null);
    return () => {};
  }
  const auth = getFirebaseAuthClient();
  return onAuthStateChanged(auth, callback);
}

export interface CreateLeadPayload {
  leadRef: string;
  name: string;
  phone: string;
  businessType: string;
  budgetRange?: string;
  details: string;
  source?: "website-form" | "admin-manual";
  status?: LeadStatus;
  notes?: string;
}

export async function createFirestoreLead(payload: CreateLeadPayload): Promise<string> {
  const db = getFirebaseDbClient();
  const docRef = await addDoc(collection(db, "leads"), {
    leadRef: payload.leadRef,
    name: payload.name,
    phone: payload.phone,
    businessType: payload.businessType,
    budgetRange: payload.budgetRange || "Not specified",
    details: payload.details,
    status: payload.status ?? "New",
    notes: payload.notes ?? "",
    source: payload.source ?? "website-form",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
}

export function subscribeLeads(
  onData: (leads: LeadRecord[]) => void,
  onError: (err: Error) => void
): () => void {
  const db = getFirebaseDbClient();
  const q = query(collection(db, "leads"), orderBy("createdAt", "desc"));

  return onSnapshot(
    q,
    (snapshot) => {
      const rows: LeadRecord[] = snapshot.docs.map((snap) => {
        const d = snap.data() as {
          leadRef?: string;
          name?: string;
          phone?: string;
          businessType?: string;
          budgetRange?: string;
          details?: string;
          status?: LeadStatus;
          notes?: string;
          source?: "website-form" | "admin-manual";
          createdAt?: Timestamp | null;
        };
        return {
          id: snap.id,
          leadRef: d.leadRef ?? snap.id.slice(0, 8).toUpperCase(),
          name: d.name ?? "Unknown",
          phone: d.phone ?? "",
          businessType: d.businessType ?? "Other Custom Software",
          budgetRange: d.budgetRange ?? "Not specified",
          details: d.details ?? "",
          status: d.status ?? "New",
          notes: d.notes ?? "",
          source: d.source ?? "website-form",
          createdAtMs: d.createdAt ? d.createdAt.toMillis() : Date.now(),
        };
      });
      onData(rows);
    },
    (error) => {
      onError(error instanceof Error ? error : new Error("Failed to load leads from Firestore."));
    }
  );
}

export async function updateLeadFields(
  id: string,
  updates: Partial<Pick<LeadRecord, "status" | "notes">>
): Promise<void> {
  const db = getFirebaseDbClient();
  await updateDoc(doc(db, "leads", id), {
    ...updates,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteLeadRecord(id: string): Promise<void> {
  const db = getFirebaseDbClient();
  await deleteDoc(doc(db, "leads", id));
}
