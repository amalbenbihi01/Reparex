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
  placeholderTextColor = '#64748b',
  ...textInputProps
}: InputProps) {
  const isMultiline = Boolean(textInputProps.multiline);

  return (
    <View className={`w-full ${containerClassName}`}>
      {label && (
        <Text className="text-sm font-semibold text-slate-800 mb-1.5">
          {label}
        </Text>
      )}
      <View
        className={`flex-row bg-white border rounded-xl px-4 ${
          isMultiline ? 'items-start py-3.5' : 'items-center py-3'
        } ${error ? 'border-red-500' : 'border-slate-300'}`}
      >
        {icon && (
          <View className={`mr-2.5 ${isMultiline ? 'mt-0.5' : ''}`}>{icon}</View>
        )}
        <TextInput
          placeholderTextColor={placeholderTextColor}
          textAlignVertical={isMultiline ? 'top' : 'center'}
          className={`flex-1 text-slate-900 text-base leading-6 ${
            isMultiline ? 'min-h-28 pt-0' : ''
          } ${className}`}
          {...textInputProps}
        />
      </View>
      {error && (
        <Text className="text-xs text-red-500 mt-1 font-medium">{error}</Text>
      )}
    </View>
  );
}
