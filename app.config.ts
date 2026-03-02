import type { ExpoConfig } from "expo/config";

const config: ExpoConfig = {
  name: "Qui Paie",
  slug: "qui-paie",
  version: "1.0.0",
  orientation: "portrait",

  icon: "./assets/icon.png",

  splash: {
    image: "./assets/splash.png",
    resizeMode: "contain",
    backgroundColor: "#E6F0FF",
  },

  web: {
    favicon: "./assets/favicon.png",
  },

  extra: {
    eas: {
      projectId: "e788ed56-a920-4130-a073-bf2e93262073",
    },
    firebase: {
      apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
      authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
      projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
      storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
      appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
    },
  },

  plugins: [
    [
      "expo-nearby-connections",
      {
        bonjourServicesName: "quipaie",
        localNetworkUsagePermissionText:
          "Qui Paie Local a besoin d’accès au réseau local pour détecter vos amis à proximité.",
      },
    ],
    "sentry-expo",
  ],

  ios: {
    bundleIdentifier: "com.example.quipaie",
    supportsTablet: false,
    infoPlist: {
      NSBluetoothAlwaysUsageDescription:
        "Qui Paie Local utilise Bluetooth pour détecter vos amis à proximité.",
      NSLocalNetworkUsageDescription:
        "Qui Paie Local a besoin d’accès au réseau local pour détecter vos amis à proximité.",
    },
  },

  android: {
    package: "com.example.quipaie",
    adaptiveIcon: {
      foregroundImage: "./assets/adaptive-icon.png",
      backgroundColor: "#E6F0FF",
    },
    permissions: [
      "android.permission.BLUETOOTH",
      "android.permission.BLUETOOTH_ADMIN",
      "android.permission.BLUETOOTH_CONNECT",
      "android.permission.BLUETOOTH_SCAN",
      "android.permission.BLUETOOTH_ADVERTISE",
      "android.permission.ACCESS_FINE_LOCATION",
      "android.permission.ACCESS_COARSE_LOCATION",
      "android.permission.NEARBY_WIFI_DEVICES",
    ],
  },
};

export default config;
