import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Button, Card, Badge } from '@/components/ui';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView
        contentContainerClassName="p-6 justify-between flex-grow"
        showsVerticalScrollIndicator={false}
      >
        {/* En-tête avec Logo et Slogan */}
        <View className="items-center mt-6">
          <View className="w-20 h-20 rounded-3xl bg-blue-600 items-center justify-center shadow-lg shadow-blue-500/30 mb-4">
            <Ionicons name="construct" size={40} color="#ffffff" />
          </View>

          <Text className="text-4xl font-extrabold text-blue-600 tracking-tight">
            Repare<Text className="text-amber-500">X</Text>
          </Text>

          <Text className="text-lg font-semibold text-slate-700 mt-2 text-center">
            Don't replace it. Repair it.
          </Text>

          <Badge
            label="Partout au Maroc 🇲🇦"
            variant="secondary"
            className="mt-3"
          />
        </View>

        {/* Présentation courte et points forts */}
        <View className="my-6 gap-3">
          <Card>
            <Text className="text-base font-bold text-slate-900 mb-2">
              Donnez une seconde vie à vos appareils
            </Text>
            <Text className="text-sm text-slate-600 leading-5">
              Trouvez facilement des réparateurs de confiance pour vos smartphones,
              votre électroménager, votre plomberie et vos installations.
            </Text>
          </Card>

          <View className="flex-row gap-3">
            <View className="flex-1 bg-white p-3.5 rounded-xl border border-slate-200/70 items-center">
              <Ionicons name="flash-outline" size={22} color="#2563eb" />
              <Text className="text-xs font-bold text-slate-800 mt-1">Rapide</Text>
              <Text className="text-[11px] text-slate-500 text-center">Devis instantanés</Text>
            </View>

            <View className="flex-1 bg-white p-3.5 rounded-xl border border-slate-200/70 items-center">
              <Ionicons name="shield-checkmark-outline" size={22} color="#059669" />
              <Text className="text-xs font-bold text-slate-800 mt-1">Certifié</Text>
              <Text className="text-[11px] text-slate-500 text-center">Artisans vérifiés</Text>
            </View>

            <View className="flex-1 bg-white p-3.5 rounded-xl border border-slate-200/70 items-center">
              <Ionicons name="wallet-outline" size={22} color="#f59e0b" />
              <Text className="text-xs font-bold text-slate-800 mt-1">Économique</Text>
              <Text className="text-[11px] text-slate-500 text-center">100% gratuit</Text>
            </View>
          </View>
        </View>

        {/* Boutons d'action */}
        <View className="gap-3 mb-2">
          <Button
            title="Commencer"
            variant="primary"
            onPress={() => router.push('/(auth)/role-select')}
            icon={<Ionicons name="arrow-forward" size={20} color="#ffffff" />}
          />

          <Button
            title="Se connecter"
            variant="outline"
            onPress={() => router.push('/(auth)/login')}
          />

          {/* Lien simple pour accéder à la page Practice */}
          <Pressable
            onPress={() => router.push('/practice')}
            className="py-2.5 items-center"
          >
            <Text className="text-sm font-semibold text-blue-600 underline">
              Ouvrir la page Practice (TP)
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
