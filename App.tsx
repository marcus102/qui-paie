import "react-native-gesture-handler";
import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";

import { RootNavigator } from "./src/navigation/RootNavigator";
import { AppStateProvider } from "./src/state/AppState";
import { registerInstallOnce } from "./src/services/telemetry";
import { initSentry } from "./src/services/sentry";

export default function App() {
  useEffect(() => {
    initSentry();
    registerInstallOnce().catch(() => {});
  }, []);

  return (
    <AppStateProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </AppStateProvider>
  );
}
