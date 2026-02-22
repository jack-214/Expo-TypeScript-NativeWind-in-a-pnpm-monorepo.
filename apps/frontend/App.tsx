import { StatusBar } from "expo-status-bar";
import { PropsWithChildren } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import "./global.css";
import HomeScreen from "./app/index";

function AppProviders({ children }: PropsWithChildren) {
  return (
    <SafeAreaProvider>
      {children}
      <StatusBar style="light" />
    </SafeAreaProvider>
  );
}

export default function App() {
  return (
    <AppProviders>
      <HomeScreen />
    </AppProviders>
  );
}
