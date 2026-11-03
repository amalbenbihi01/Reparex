import { View, Text } from 'react-native';

type BadgeVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'neutral';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  className?: string;
}

export function Badge({ label, variant = 'primary', className = '' }: BadgeProps) {
  // Styles selon la variante
  const variantStyles: Record<BadgeVariant, { container: string; text: string }> = {
    primary: {
      container: 'bg-blue-50 border-blue-200',
      text: 'text-blue-700',
    },
    secondary: {
      container: 'bg-amber-50 border-amber-200',
      text: 'text-amber-700',
    },
    success: {
      container: 'bg-emerald-50 border-emerald-200',
      text: 'text-emerald-700',
    },
    warning: {
      container: 'bg-orange-50 border-orange-200',
      text: 'text-orange-700',
    },
    neutral: {
      container: 'bg-slate-100 border-slate-200',
      text: 'text-slate-700',
    },
  };

  const selected = variantStyles[variant];

  return (
    <View
      className={`self-start px-3 py-1 rounded-full border ${selected.container} ${className}`}
    >
      <Text className={`text-xs font-semibold ${selected.text}`}>{label}</Text>
    </View>
  );
}
