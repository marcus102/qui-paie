import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { HomeScreen } from "../screens/HomeScreen";
import { CreateSessionScreen } from "../screens/CreateSessionScreen";
import { HostDiscoveryScreen } from "../screens/HostDiscoveryScreen";
import { ManualAddModal } from "../screens/ManualAddModal";
import { GuestVisibleScreen } from "../screens/GuestVisibleScreen";
import { DrawScreen } from "../screens/DrawScreen";
import { ResultScreen } from "../screens/ResultScreen";
import { SettingsScreen } from "../screens/SettingsScreen";
import { HostQRScreen } from "../screens/HostQRScreen";
import { HostScanGuestQRScreen } from "../screens/HostScanGuestQRScreen";
import { GuestJoinByQRScreen } from "../screens/GuestJoinByQRScreen";
import { GuestMyQRScreen } from "../screens/GuestMyQRScreen";
import { AboutScreen } from "../screens/AboutScreen";
import { TermsScreen } from "../screens/TermsScreen";
import { FeedbackScreen } from "../screens/FeedbackScreen";

export type RootStackParamList = {
  Home: undefined;
  CreateSession: undefined;
  HostDiscovery: { autoStartDiscovery: boolean } | undefined;
  ManualAdd: undefined;
  GuestVisible: undefined;
  Draw: undefined;
  Result: undefined;
  Settings: undefined;
  HostQR: undefined;
  HostScanGuestQR: undefined;
  GuestJoinByQR: undefined;
  About: undefined;
  Terms: undefined;
  Feedback: undefined;
  GuestMyQR: { sessionId: string; guestName: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="CreateSession"
        component={CreateSessionScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="HostDiscovery"
        component={HostDiscoveryScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ManualAdd"
        component={ManualAddModal}
        options={{ presentation: "modal", headerShown: false }}
      />
      <Stack.Screen
        name="GuestVisible"
        component={GuestVisibleScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Draw"
        component={DrawScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Result"
        component={ResultScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="HostQR"
        component={HostQRScreen}
        options={{ headerShown: false, presentation: "modal" }}
      />
      <Stack.Screen
        name="HostScanGuestQR"
        component={HostScanGuestQRScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="GuestJoinByQR"
        component={GuestJoinByQRScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="GuestMyQR"
        component={GuestMyQRScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="About"
        component={AboutScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Terms"
        component={TermsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Feedback"
        component={FeedbackScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
