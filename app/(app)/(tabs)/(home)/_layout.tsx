import { Stack } from "expo-router";
import React from "react";

export default function MoreLayout() {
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
            {/* <Slot /> */}
            <Stack.Screen
                name="index"
                options={{
                    headerStyle: {
                        backgroundColor: "#141414",
                    },
                    title: "Home",
                }}
            />
            {/* <JsStack.Screen
                name="notifications/index"
                options={{
                    cardStyleInterpolator: screenInterpolatorSideBySide,
                    // headerShown: false,
                }}
            /> */}
        </Stack>
    );
}

// import { Slot } from "expo-router";

// export default function HomeLayout() {
//   return (
//     <>
//       <Slot />
//     </>
//   );
// }
