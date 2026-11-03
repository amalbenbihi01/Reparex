import { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Card, Header, Badge, Button, Input } from '@/components/ui';

export default function ClientHomeScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');

  // Catégories populaires en raccourci
  const popularCategories = [
    { id: 'smartphones', name: 'Smartphones', icon: 'phone-portrait-outline', count: '120 pros' },
    { id: 'electro', name: 'Électroménager', icon: 'tv-outline', count: '85 pros' },
    { id: 'plumbing', name: 'Plomberie', icon: 'water-outline', count: '64 pros' },
    { id: 'ac', name: 'Climatisation', icon: 'snow-outline', count: '42 pros' },
  ];

  // Aperçu de réparateurs fictifs
  const featuredRepairers = [
    {
      id: '1',
      name: 'Youssef El Alami',
      specialty: 'Réparation Smartphones & PC',
      city: 'Casablanca (Maârif)',
      rating: 4.9,
      reviews: 128,
      verified: true,
    },
    {
      id: '2',
      name: 'Hassan Amrani',
      specialty: 'Électroménager & Climatisation',
      city: 'Rabat (Agdal)',
      rating: 4.8,
      reviews: 94,
      verified: true,
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView
        contentContainerClassName="p-5 pb-8"
        showsVerticalScrollIndicator={false}
      >
        {/* En-tête Client */}
        <View className="flex-row items-center justify-between mb-4">
          <View>
            <Text className="text-sm font-semibold text-slate-500">
              Bonjour 👋
            </Text>
            <Text className="text-2xl font-extrabold text-slate-900">
              Bienvenue sur Repare<Text className="text-amber-500">X</Text>
            </Text>
          </View>
          <View className="w-10 h-10 rounded-full bg-blue-100 items-center justify-center">
            <Ionicons name="notifications-outline" size={20} color="#2563eb" />
          </View>
        </View>

        {/* Barre de recherche */}
        <View className="mb-5">
          <Input
            placeholder="Que souhaitez-vous réparer aujourd'hui ?"
            value={search}
            onChangeText={setSearch}
            icon={<Ionicons name="search" size={20} color="#94a3b8" />}
          />
        </View>

        {/* Bannière Action : Créer une demande */}
        <Card className="bg-blue-600 border-0 mb-6 p-5">
          <View className="flex-row items-center justify-between mb-2">
            <Badge label="100% Gratuit" variant="secondary" className="bg-amber-400 border-0" />
            <Ionicons name="sparkles" size={20} color="#fcd34d" />
          </View>
          <Text className="text-xl font-extrabold text-white mb-1">
            Un appareil en panne ?
          </Text>
          <Text className="text-sm text-blue-100 mb-4 leading-5">
            Décrivez votre problème en 1 minute et recevez des devis gratuits d'artisans proches de chez vous.
          </Text>
          <Button
            title="Créer une demande"
            variant="secondary"
            onPress={() => router.push('/(client)/create-request')}
            icon={<Ionicons name="add-circle-outline" size={20} color="#ffffff" />}
          />
        </Card>

        {/* Catégories populaires */}
        <View className="mb-6">
          <View className="flex-row items-center justify-between mb-3">
            <Header
              title="Catégories populaires"
              subtitle="Trouvez un réparateur par domaine"
              className="mb-0"
            />
            <Pressable onPress={() => router.push('/(client)/(tabs)/categories')}>
              <Text className="text-xs font-bold text-blue-600">Voir tout</Text>
            </Pressable>
          </View>

          <View className="flex-row flex-wrap gap-2.5">
            {popularCategories.map((cat) => (
              <Pressable
                key={cat.id}
                onPress={() => router.push('/(client)/(tabs)/categories')}
                className="flex-1 min-w-[45%] bg-white p-3.5 rounded-xl border border-slate-200/80 active:bg-slate-50"
              >
                <View className="w-9 h-9 rounded-lg bg-blue-50 items-center justify-center mb-2">
                  <Ionicons name={cat.icon as any} size={20} color="#2563eb" />
                </View>
                <Text className="text-sm font-bold text-slate-800">{cat.name}</Text>
                <Text className="text-xs text-slate-400 mt-0.5">{cat.count}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Réparateurs recommandés */}
        <View className="mb-2">
          <View className="flex-row items-center justify-between mb-3">
            <Header
              title="Réparateurs recommandés"
              subtitle="Professionnels vérifiés au Maroc"
              className="mb-0"
            />
            <Pressable onPress={() => router.push('/(client)/repairers')}>
              <Text className="text-xs font-bold text-blue-600">Tous les pros</Text>
            </Pressable>
          </View>

          <View className="gap-3">
            {featuredRepairers.map((rep) => (
              <Pressable
                key={rep.id}
                onPress={() => router.push({ pathname: '/(client)/repairer/[id]', params: { id: rep.id } })}
              >
                <Card className="active:bg-slate-50">
                  <View className="flex-row items-start justify-between mb-2">
                    <View className="flex-row items-center gap-3">
                      <View className="w-12 h-12 rounded-xl bg-slate-100 items-center justify-center">
                        <Ionicons name="person" size={24} color="#64748b" />
                      </View>
                      <View>
                        <View className="flex-row items-center gap-1.5">
                          <Text className="text-base font-bold text-slate-900">
                            {rep.name}
                          </Text>
                          {rep.verified && (
                            <Ionicons name="checkmark-circle" size={16} color="#059669" />
                          )}
                        </View>
                        <Text className="text-xs text-slate-500">{rep.specialty}</Text>
                      </View>
                    </View>
                    <Badge label="Disponible" variant="success" />
                  </View>

                  <View className="flex-row items-center justify-between pt-3 border-t border-slate-100 mt-2">
                    <View className="flex-row items-center gap-1">
                      <Ionicons name="location-outline" size={15} color="#94a3b8" />
                      <Text className="text-xs text-slate-600">{rep.city}</Text>
                    </View>
                    <View className="flex-row items-center gap-1">
                      <Ionicons name="star" size={15} color="#f59e0b" />
                      <Text className="text-xs font-bold text-slate-800">
                        {rep.rating} ({rep.reviews})
                      </Text>
                    </View>
                  </View>
                </Card>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
