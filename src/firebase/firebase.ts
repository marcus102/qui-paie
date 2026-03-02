import Constants from "expo-constants";
import { initializeApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";

type FirebaseExtra = {
  apiKey?: string;
  authDomain?: string;
  projectId?: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId?: string;
};

function getFirebaseConfig(): FirebaseExtra {
  const extra = (Constants.expoConfig?.extra ?? {}) as any;
  return (extra.firebase ?? {}) as FirebaseExtra;
}

const cfg = getFirebaseConfig();

if (!cfg.apiKey || !cfg.projectId || !cfg.appId) {
  // Fail early with a clear message in dev
  console.warn(
    "[Firebase] Missing config. Ensure EXPO_PUBLIC_FIREBASE_* env vars are set and app.config.ts includes extra.firebase."
  );
}

export const firebaseApp = getApps().length ? getApps()[0] : initializeApp(cfg as any);
export const db = getFirestore(firebaseApp);
