import { Stack } from "expo-router";
import React from "react";

import "react-native-reanimated";
import "../../assets/global.css";
export { ErrorBoundary } from "expo-router";

export default function AppLayout() {
    return (
        <Stack
            initialRouteName="(tabs)"
            screenOptions={{
                headerShown: false,
                headerStyle: {
                    backgroundColor: "#141414",
                },
                headerTitleStyle: {
                    fontFamily: "UncutSans-SmBd",
                    color: "white",
                },
                headerTintColor: "white",
                headerShadowVisible: false,
            }}
        >
            <Stack.Screen name="(tabs)" />
        </Stack>
    );
}
