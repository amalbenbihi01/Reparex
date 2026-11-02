import { View, Text } from 'react-native';

export default function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-slate-900 px-6">
      <Text className="text-4xl font-extrabold text-blue-500 mb-2">
        RepareX
      </Text>
      <Text className="text-lg text-slate-300 text-center font-medium">
        Don't replace it. Repair it.
      </Text>
    </View>
  );
}
