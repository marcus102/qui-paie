import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "qpl_seen_local_free_notice";

export async function hasSeenLocalFreeNotice(): Promise<boolean> {
  const v = await AsyncStorage.getItem(KEY);
  return v === "1";
}

export async function setSeenLocalFreeNotice(): Promise<void> {
  await AsyncStorage.setItem(KEY, "1");
}
