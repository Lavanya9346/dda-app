import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import PhoneNumberScreen from "./screens/PhoneNumberScreen";
import OTPScreen from "./screens/OTPScreen";
import FirstHomeScreen from "./screens/FirstHomeScreen";
import SelfDriveScreen from "./screens/SelfDriveScreen";

export type RootStackParamList = {
  PhoneNumberScreen: undefined;
  OTPScreen: undefined;
  FirstHomeScreen: undefined;
  SelfDriveScreen: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator id="root" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="PhoneNumberScreen" component={PhoneNumberScreen} />
        <Stack.Screen name="OTPScreen" component={OTPScreen} />
        <Stack.Screen name="FirstHomeScreen" component={FirstHomeScreen} />
        <Stack.Screen name="SelfDriveScreen" component={SelfDriveScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
