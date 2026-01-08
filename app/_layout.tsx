import { Slot, SplashScreen } from "expo-router";
import React from "react";
import { KeyboardProvider } from "react-native-keyboard-controller";
import "../assets/global.css";

export const unstable_settings = {
    initialRouteName: "(tabs)/home/index",
};
// import { IconCut } from "@/assets/images";
export default function App() {
    SplashScreen.hideAsync();

    return (
        <KeyboardProvider>
            <Slot />
        </KeyboardProvider>
    );
}
