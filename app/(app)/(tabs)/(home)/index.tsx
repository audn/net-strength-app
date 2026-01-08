import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
// import "./global.css"
import { Text, View } from "react-native";

export default function Home() {
    return (
        <View className="flex-1 items-center justify-center">
            <KeyboardAwareScrollView
                contentInsetAdjustmentBehavior="never"
                keyboardShouldPersistTaps="handled"
                keyboardDismissMode="interactive"
                automaticallyAdjustContentInsets={false}
                showsVerticalScrollIndicator={false}
                contentContainerClassName={"py-2 px-4"}
            >
                <Text className="text-xl font-bold text-white">home</Text>
            </KeyboardAwareScrollView>
        </View>
    );
}
