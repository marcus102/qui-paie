import AsyncStorage from "@react-native-async-storage/async-storage";
import { addDoc, collection, serverTimestamp, setDoc, doc } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { getInstallId } from "./telemetry";
import { getDebugDeviceInfo } from "./deviceInfo";

const KEYS = {
  email: "qpl_email",
  lastFeedbackAt: "qpl_last_feedback_at",
} as const;

const FEEDBACK_COOLDOWN_MS = 5 * 60 * 1000; // 5 minutes

export async function getSavedEmail(): Promise<string> {
  return (await AsyncStorage.getItem(KEYS.email)) ?? "";
}

export async function saveEmail(email: string): Promise<void> {
  await AsyncStorage.setItem(KEYS.email, email);
  const installId = await getInstallId();

  await setDoc(
    doc(db, "email_subscriptions", installId),
    {
      installId,
      email,
      deletedAt: null,
      updatedAt: serverTimestamp(),
      createdAt: serverTimestamp(),
    },
    { merge: true }
  );
}

export async function removeEmail(): Promise<void> {
  const installId = await getInstallId();

  await AsyncStorage.removeItem(KEYS.email);

  await setDoc(
    doc(db, "email_subscriptions", installId),
    {
      installId,
      email: null,
      deletedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

async function getLastFeedbackAt(): Promise<number> {
  const v = await AsyncStorage.getItem(KEYS.lastFeedbackAt);
  const n = v ? Number(v) : 0;
  return Number.isFinite(n) ? n : 0;
}

async function setLastFeedbackAt(ts: number): Promise<void> {
  await AsyncStorage.setItem(KEYS.lastFeedbackAt, String(ts));
}

export async function canSendFeedbackNow(): Promise<{ ok: boolean; waitMs: number }> {
  const last = await getLastFeedbackAt();
  const now = Date.now();
  const diff = now - last;
  if (diff >= FEEDBACK_COOLDOWN_MS) return { ok: true, waitMs: 0 };
  return { ok: false, waitMs: FEEDBACK_COOLDOWN_MS - diff };
}

export async function sendFeedback(message: string): Promise<void> {
  const installId = await getInstallId();

  const gate = await canSendFeedbackNow();
  if (!gate.ok) {
    const secs = Math.ceil(gate.waitMs / 1000);
    throw new Error(`Cooldown: please wait ${secs}s`);
  }

  const debug = getDebugDeviceInfo();

  await addDoc(collection(db, "feedback"), {
    installId,
    message,
    debug,
    createdAt: serverTimestamp(),
  });

  await setLastFeedbackAt(Date.now());
}
