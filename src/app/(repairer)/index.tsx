import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Button, Card, Badge } from '@/components/ui';
import { Ionicons } from '@expo/vector-icons';

export default function RepairerHomePlaceholder() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-slate-50 p-5 justify-between">
      <View className="items-center my-6">
        <View className="w-16 h-16 rounded-2xl bg-amber-100 items-center justify-center mb-3">
          <Ionicons name="construct-outline" size={32} color="#f59e0b" />
        </View>
        <Badge label="Espace Réparateur Pro" variant="secondary" className="mb-2" />
        <Text className="text-2xl font-bold text-slate-900 text-center">
          Tableau de bord Réparateur
        </Text>
        <Text className="text-sm text-slate-500 text-center mt-1">
          Navigation démo validée avec succès.
        </Text>
      </View>

      <Card className="my-auto">
        <Text className="text-base font-semibold text-slate-800 mb-2">
          Espace en cours de préparation (Étape 4)
        </Text>
        <Text className="text-sm text-slate-600 leading-5">
          Cet écran sera enrichi lors de l'étape 4 avec les demandes de dépannage autour de vous, vos devis et vos interventions.
        </Text>
      </Card>

      <Button
        title="Changer de rôle (Retour au choix)"
        variant="outline"
        onPress={() => router.replace('/(auth)/role-select')}
      />
    </SafeAreaView>
  );
}
