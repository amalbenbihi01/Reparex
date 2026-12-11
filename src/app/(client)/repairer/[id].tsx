import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Card, Header, Badge, Button } from '@/components/ui';

const repairerAvatar = require('../../../../assets/images/repairer-avatar.jpg');

export default function RepairerProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  // Données fictives selon l'identifiant
  const profile = {
    id: id || '1',
    name: id === '2' ? 'Hassan Amrani' : 'Youssef El Alami',
    specialty: id === '2' ? 'Électroménager & Climatisation' : 'Smartphones & PC Portables',
    city: id === '2' ? 'Rabat (Agdal, Hassan, Souissi)' : 'Casablanca (Maârif, Gauthier, Centre)',
    rating: 4.9,
    reviewsCount: 128,
    responseTime: '< 30 minutes',
    warranty: 'Garantie 3 mois sur pièces',
    description:
      'Artisan réparateur professionnel avec plus de 8 années d’expérience. Équipé d’un atelier moderne et de pièces de rechange de qualité originale certifiée.',
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f8fafc' }}>
      <ScrollView
        contentContainerClassName="p-5 pb-12"
        showsVerticalScrollIndicator={false}
      >
        {/* Navigation retour */}
        <Pressable
          onPress={() => router.back()}
          className="flex-row items-center mb-3"
        >
          <Ionicons name="arrow-back" size={22} color="#2563eb" />
          <Text className="text-sm font-semibold text-blue-600 ml-1">Retour</Text>
        </Pressable>

        {/* Fiche identité */}
        <Card className="items-center py-6 mb-4">
          <View
            style={{
              width: 84,
              height: 84,
              borderRadius: 42,
              borderColor: '#fde68a',
              borderWidth: 2,
              overflow: 'hidden',
            }}
            className="mb-3 bg-amber-50"
          >
            <Image
              source={repairerAvatar}
              style={{ width: '100%', height: '100%' }}
              resizeMode="cover"
            />
          </View>
          <View className="flex-row items-center gap-1.5">
            <Text className="text-xl font-extrabold text-slate-900">
              {profile.name}
            </Text>
            <Ionicons name="checkmark-circle" size={18} color="#059669" />
          </View>
          <Text className="text-sm text-slate-500 mt-1">{profile.specialty}</Text>

          <View className="flex-row items-center gap-2 mt-3">
            <Badge label="Artisan Vérifié" variant="success" />
            <Badge label="Top Réparateur" variant="secondary" />
          </View>
        </Card>

        {/* Statistiques clés */}
        <View className="flex-row gap-2.5 mb-4">
          <View className="flex-1 bg-white p-3 rounded-xl border border-slate-200/80 items-center">
            <View className="flex-row items-center gap-1">
              <Ionicons name="star" size={16} color="#f59e0b" />
              <Text className="text-sm font-bold text-slate-900">{profile.rating}</Text>
            </View>
            <Text className="text-[11px] text-slate-400 mt-0.5">128 avis</Text>
          </View>

          <View className="flex-1 bg-white p-3 rounded-xl border border-slate-200/80 items-center">
            <Ionicons name="time-outline" size={18} color="#2563eb" />
            <Text className="text-xs font-bold text-slate-900 mt-0.5">
              {profile.responseTime}
            </Text>
            <Text className="text-[11px] text-slate-400">Réponse</Text>
          </View>

          <View className="flex-1 bg-white p-3 rounded-xl border border-slate-200/80 items-center">
            <Ionicons name="shield-outline" size={18} color="#059669" />
            <Text className="text-xs font-bold text-slate-900 mt-0.5">Garantie</Text>
            <Text className="text-[11px] text-slate-400">3 mois</Text>
          </View>
        </View>

        {/* Détails et Zone */}
        <Card className="gap-3 mb-4">
          <Text className="text-base font-bold text-slate-900">À propos</Text>
          <Text className="text-sm text-slate-600 leading-5">
            {profile.description}
          </Text>

          <View className="pt-2 border-t border-slate-100">
            <Text className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">
              Zone d'intervention
            </Text>
            <View className="flex-row items-center gap-1.5">
              <Ionicons name="location" size={16} color="#2563eb" />
              <Text className="text-sm font-semibold text-slate-800">
                {profile.city}
              </Text>
            </View>
          </View>
        </Card>

        {/* Bouton d'action */}
        <Button
          title="Demander un devis à cet artisan"
          variant="primary"
          onPress={() => router.push('/(client)/create-request')}
          icon={<Ionicons name="chatbubbles-outline" size={20} color="#ffffff" />}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
