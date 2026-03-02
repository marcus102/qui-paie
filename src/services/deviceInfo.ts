import { Platform } from "react-native";
import Constants from "expo-constants";
import * as Device from "expo-device";

export function getDebugDeviceInfo() {
  return {
    appVersion: Constants.expoConfig?.version ?? "unknown",
    buildNumber:
      Platform.OS === "ios"
        ? (Constants.expoConfig?.ios?.buildNumber ?? "unknown")
        : (Constants.expoConfig?.android?.versionCode ?? "unknown"),
    platform: Platform.OS,
    platformVersion: Platform.Version,
    deviceName: Device.deviceName ?? null,
    modelName: Device.modelName ?? null,
    manufacturer: Device.manufacturer ?? null,
    brand: Device.brand ?? null,
    osName: Device.osName ?? null,
    osVersion: Device.osVersion ?? null,
  };
}
