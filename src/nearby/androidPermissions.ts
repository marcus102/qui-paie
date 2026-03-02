import {
  Alert,
  PermissionsAndroid,
  Platform,
  type Permission,
} from "react-native";

export async function requestNearbyPermissionsAndroid(): Promise<boolean> {
  if (Platform.OS !== "android") return true;

  const sdkInt = typeof Platform.Version === "number" ? Platform.Version : 0;

  const perms: Permission[] = [];

  perms.push(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION);

  if (sdkInt >= 31) {
    perms.push(PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN);
    perms.push(PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT);
    perms.push(PermissionsAndroid.PERMISSIONS.BLUETOOTH_ADVERTISE);
  }

  if (sdkInt >= 33) {
    perms.push("android.permission.NEARBY_WIFI_DEVICES" as Permission);
  }

  const results = await PermissionsAndroid.requestMultiple(perms);

  const denied = Object.entries(results).filter(
    ([, v]) => v !== PermissionsAndroid.RESULTS.GRANTED,
  );

  if (denied.length > 0) {
    Alert.alert(
      "Permissions",
      "Some permissions were denied. Nearby discovery may not work until you allow them in Settings.",
    );
    return false;
  }

  return true;
}
