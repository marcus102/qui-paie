import Constants from "expo-constants";
import * as Sentry from "sentry-expo";

export function initSentry() {
  const dsn = process.env.EXPO_PUBLIC_SENTRY_DSN;

  if (!dsn) {
    console.warn("[Sentry] Missing EXPO_PUBLIC_SENTRY_DSN");
    return;
  }

  Sentry.init({
    dsn,
    enableInExpoDevelopment: false,
    debug: false,
    environment: __DEV__ ? "development" : "production",
    release: Constants.expoConfig?.version ?? "unknown",
  });
}

export { Sentry };
