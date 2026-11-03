import { View, Text, TextInput, TextInputProps } from 'react-native';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  containerClassName?: string;
}

export function Input({
  label,
  error,
  icon,
  containerClassName = '',
  className = '',
  ...textInputProps
}: InputProps) {
  return (
    <View className={`w-full ${containerClassName}`}>
      {label && (
        <Text className="text-sm font-semibold text-slate-700 mb-1.5">
          {label}
        </Text>
      )}
      <View
        className={`flex-row items-center bg-white border rounded-xl px-3.5 py-2.5 ${
          error ? 'border-red-500' : 'border-slate-200'
        }`}
      >
        {icon && <View className="mr-2 text-slate-400">{icon}</View>}
        <TextInput
          placeholderTextColor="#94a3b8"
          className={`flex-1 text-slate-900 text-base ${className}`}
          {...textInputProps}
        />
      </View>
      {error && (
        <Text className="text-xs text-red-500 mt-1 font-medium">{error}</Text>
      )}
    </View>
  );
}
