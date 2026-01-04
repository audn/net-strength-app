// import "./global.css"
import { Link, useSegments } from "expo-router";
import { Text, View } from "react-native";

export default function WorkoutScreen() {
    console.log("segments", useSegments());

    return (
        <View className="flex-1 items-center justify-center">
            <Text className="text-xl font-bold text-white">Workout</Text>
            <Link href="./exercise" className="mt-12 text-blue-500">
                view exercise
            </Link>
        </View>
    );
}
