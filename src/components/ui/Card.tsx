import { View } from 'react-native';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <View
      className={`bg-white rounded-2xl p-5 border border-slate-200/70 shadow-sm ${className}`}
    >
      {children}
    </View>
  );
}
