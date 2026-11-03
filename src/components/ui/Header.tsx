import { View, Text } from 'react-native';

interface HeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export function Header({ title, subtitle, className = '' }: HeaderProps) {
  return (
    <View className={`mb-4 ${className}`}>
      <Text className="text-2xl font-extrabold text-slate-900 tracking-tight">
        {title}
      </Text>
      {subtitle && (
        <Text className="text-sm font-medium text-slate-500 mt-1 leading-5">
          {subtitle}
        </Text>
      )}
    </View>
  );
}
