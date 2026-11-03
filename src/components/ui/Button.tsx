import { Pressable, Text, View } from 'react-native';

type ButtonVariant = 'primary' | 'secondary' | 'outline';

interface ButtonProps {
  title: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  className?: string;
  icon?: React.ReactNode;
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  className = '',
  icon,
}: ButtonProps) {
  // Styles du conteneur selon la variante
  const containerVariant: Record<ButtonVariant, string> = {
    primary: 'bg-blue-600 active:bg-blue-700 border border-blue-600',
    secondary: 'bg-amber-500 active:bg-amber-600 border border-amber-500',
    outline: 'bg-transparent active:bg-blue-50 border-2 border-blue-600',
  };

  // Styles du texte selon la variante
  const textVariant: Record<ButtonVariant, string> = {
    primary: 'text-white',
    secondary: 'text-white',
    outline: 'text-blue-600',
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      className={`flex-row items-center justify-center py-3.5 px-6 rounded-xl ${containerVariant[variant]} ${
        disabled ? 'opacity-50' : ''
      } ${className}`}
    >
      {icon && <View className="mr-2">{icon}</View>}
      <Text className={`text-base font-bold text-center ${textVariant[variant]}`}>
        {title}
      </Text>
    </Pressable>
  );
}
