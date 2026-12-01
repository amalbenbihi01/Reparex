import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Card, Header, Badge, Button } from '@/components/ui';

export default function RoleSelectScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView
        contentContainerClassName="p-6 justify-between flex-grow"
        showsVerticalScrollIndicator={false}
      >
        {/* En-tête */}
        <View>
          <Pressable
            onPress={() => router.back()}
            className="flex-row items-center mb-4"
          >
            <Ionicons name="arrow-back" size={22} color="#2563eb" />
            <Text className="text-sm font-semibold text-blue-600 ml-1">Retour</Text>
          </Pressable>

          <Header
            title="Choisissez votre profil"
            subtitle="Sélectionnez l'espace qui correspond à vos besoins pour continuer en mode démo."
          />
        </View>

        {/* 2 Cartes de choix de rôle */}
        <View className="gap-4 my-auto">
          {/* Carte 1 : Espace Client */}
          <Pressable onPress={() => router.replace('/(client)/(tabs)' as any)}>
            <Card className="border-2 border-blue-600 active:bg-blue-50/50">
              <View className="flex-row items-start justify-between mb-3">
                <View className="w-12 h-12 rounded-xl bg-blue-100 items-center justify-center">
                  <Ionicons name="person" size={24} color="#2563eb" />
                </View>
                <Badge label="Client" variant="primary" />
              </View>

              <Text className="text-lg font-bold text-slate-900 mb-1">
                J'ai besoin d'une réparation
              </Text>
              <Text className="text-sm text-slate-600 leading-5 mb-4">
                Publiez gratuitement vos demandes de dépannage, recevez plusieurs devis et choisissez l'artisan idéal.
              </Text>

              <Button
                title="Accéder à l'espace Client"
                variant="primary"
                onPress={() => router.replace('/(client)/(tabs)' as any)}
                icon={<Ionicons name="arrow-forward" size={18} color="#ffffff" />}
              />
            </Card>
          </Pressable>

          {/* Carte 2 : Espace Réparateur */}
          <Pressable onPress={() => router.replace('/(repairer)/(tabs)' as any)}>
            <Card className="border-2 border-amber-500 active:bg-amber-50/50">
              <View className="flex-row items-start justify-between mb-3">
                <View className="w-12 h-12 rounded-xl bg-amber-100 items-center justify-center">
                  <Ionicons name="construct" size={24} color="#f59e0b" />
                </View>
                <Badge label="Réparateur Pro" variant="secondary" />
              </View>

              <Text className="text-lg font-bold text-slate-900 mb-1">
                Je suis réparateur professionnel
              </Text>
              <Text className="text-sm text-slate-600 leading-5 mb-4">
                Découvrez les pannes signalées dans votre ville, envoyez vos propositions et développez votre clientèle.
              </Text>

              <Button
                title="Accéder à l'espace Réparateur"
                variant="secondary"
                onPress={() => router.replace('/(repairer)/(tabs)' as any)}
                icon={<Ionicons name="arrow-forward" size={18} color="#ffffff" />}
              />
            </Card>
          </Pressable>
        </View>

        {/* Liens en bas & Accès Démo Admin */}
        <View className="items-center mt-6 gap-3">
          <Text className="text-xs text-slate-400 text-center">
            Vous pourrez basculer entre les modes à tout moment depuis les profils.
          </Text>

          <Pressable
            onPress={() => router.replace('/(admin)/(tabs)' as any)}
            className="flex-row items-center py-2 px-3.5 bg-slate-100 rounded-xl active:bg-slate-200"
          >
            <Ionicons name="shield-checkmark-outline" size={16} color="#4f46e5" />
            <Text className="text-xs font-bold text-indigo-600 ml-1.5">
              Accès Démo : Espace Administrateur
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
