import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function _Layout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack>
        <Stack.Screen
          name="index"
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="(tabs)"
          options={{headerShown: false}}
        />
      </Stack>
    </GestureHandlerRootView>);
}

