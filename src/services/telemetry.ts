import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";
import Constants from "expo-constants";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { uid } from "../utils/uid";

const KEYS = {
  installId: "qpl_install_id",
} as const;

export async function getInstallId(): Promise<string> {
  const existing = await AsyncStorage.getItem(KEYS.installId);
  if (existing) return existing;

  const id = uid("install");
  await AsyncStorage.setItem(KEYS.installId, id);
  return id;
}

export async function registerInstallOnce(): Promise<void> {
  const installId = await getInstallId();

  // one doc per installId → you can count docs for installs
  await setDoc(
    doc(db, "installs", installId),
    {
      installId,
      platform: Platform.OS,
      device: Platform.Version,
      appVersion: Constants.expoConfig?.version ?? "unknown",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}
