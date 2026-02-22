import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      <View className="flex-1 items-center justify-center gap-3 px-6">
        <Text className="text-3xl font-bold text-slate-100">Music App</Text>
        <Text className="text-center text-base text-slate-300">
          Expo + TypeScript + NativeWind in a pnpm monorepo.
        </Text>
      </View>
    </SafeAreaView>
  );
}
