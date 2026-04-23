import * as Haptics from "expo-haptics";
import { useState } from "react";
import { Pressable, SafeAreaView, Text, View } from "react-native";

export default function Index() {
  const [message, setMessage] = useState("No vibration triggered yet.");

  const handleVibrate = async () => {
    try {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setMessage("Vibration triggered successfully!");
    } catch (error) {
      setMessage("Vibration is not available on this device.");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 items-center justify-center px-6">
        <Text className="mb-6 text-3xl font-bold">Vibration Demo</Text>

        <Pressable
          onPress={handleVibrate}
          className="rounded-xl bg-black px-6 py-4"
        >
          <Text className="text-base font-semibold text-white">
            Trigger Vibration
          </Text>
        </Pressable>

        <Text className="mt-6 text-center text-base text-gray-700">
          {message}
        </Text>
      </View>
    </SafeAreaView>
  );
}
