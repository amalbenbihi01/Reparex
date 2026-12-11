import { View } from 'react-native';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  const hasCustomBg = /\bbg-/.test(className);
  const hasCustomBorder = /\bborder-0|\bborder-none/.test(className);

  return (
    <View
      className={`${hasCustomBg ? '' : 'bg-white '}rounded-2xl p-5 ${
        hasCustomBorder ? '' : 'border border-slate-200/70 '
      }shadow-sm ${className}`}
    >
      {children}
    </View>
  );
}
