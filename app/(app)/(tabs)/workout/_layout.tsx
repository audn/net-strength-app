import { Stack } from "expo-router";
import React from "react";

export default function WorkoutLayout() {
    return (
        <Stack
            initialRouteName="index"
            screenOptions={{
                headerTintColor: "white",
                contentStyle: {
                    backgroundColor: "#141414",
                },
                headerBackTitle: "Back",
            }}
        >
            <Stack.Screen
                name="index"
                options={{
                    headerStyle: {
                        backgroundColor: "#141414",
                    },
                    title: "Home",
                }}
            />
            <Stack.Screen
                name="exercise/index"
                options={{
                    headerStyle: {
                        backgroundColor: "#141414",
                    },
                    title: "Exercise",
                }}
            />
        </Stack>
    );
}
