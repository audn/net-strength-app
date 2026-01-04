import {
    Badge,
    Icon,
    Label,
    NativeTabs,
} from "expo-router/unstable-native-tabs";
import React from "react";
import { DynamicColorIOS } from "react-native";

// import { IconCut } from "@/assets/images";

export default function TabLayout() {
    return (
        <NativeTabs
            // backgroundColor={"red"}
            // blurEffect="light"
            labelStyle={{
                // For the text color
                color: DynamicColorIOS({
                    dark: "white",
                    light: "black",
                }),
            }}
            // badgeBackgroundColor={"#9b5ffa"}
            iconColor={{
                default: "#667085",
                selected: "#9b5ffa",
            }}
            // For the selected icon color
            tintColor={DynamicColorIOS({
                dark: "white",
                light: "black",
            })}
        >
            <NativeTabs.Trigger name="(home)">
                <Label>Home</Label>
                <Badge>9+</Badge>
                <Icon sf="house.fill" drawable="custom_android_drawable" />
            </NativeTabs.Trigger>

            <NativeTabs.Trigger name="workout">
                <Label>Workout</Label>
                <Icon sf="dumbbell" drawable="custom_workout_drawable" />
            </NativeTabs.Trigger>
        </NativeTabs>
    );
}
