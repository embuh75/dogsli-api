import { initializeApp, cert } from "firebase-admin/app";
import type  { ServiceAccount } from "firebase-admin/app";
import { Firestore, getFirestore } from "firebase-admin/firestore";
import key from "../../fun-app-key.json" with { type: "json" };

initializeApp({ credential: cert(key as ServiceAccount) });

export const db = getFirestore();
