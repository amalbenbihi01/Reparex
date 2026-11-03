import { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Header, Card, Badge, Input } from '@/components/ui';

export default function RepairersListScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');

  const repairers = [
    {
      id: '1',
      name: 'Youssef El Alami',
      specialty: 'Smartphones & Tablettes Apple/Android',
      city: 'Casablanca (Maârif)',
      rating: 4.9,
      reviews: 128,
      experience: '7 ans d’expérience',
      verified: true,
    },
    {
      id: '2',
      name: 'Hassan Amrani',
      specialty: 'Électroménager & Climatisation',
      city: 'Rabat (Agdal)',
      rating: 4.8,
      reviews: 94,
      experience: '12 ans d’expérience',
      verified: true,
    },
    {
      id: '3',
      name: 'Rachid Berrada',
      specialty: 'Plomberie sanitaire & Chauffe-eau',
      city: 'Marrakech (Guéliz)',
      rating: 4.95,
      reviews: 210,
      experience: '15 ans d’expérience',
      verified: true,
    },
    {
      id: '4',
      name: 'Karim Tazi',
      specialty: 'Électricité générale & Dépannage',
      city: 'Tanger (Centre-ville)',
      rating: 4.7,
      reviews: 62,
      experience: '5 ans d’expérience',
      verified: true,
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView
        contentContainerClassName="p-5 pb-8"
        showsVerticalScrollIndicator={false}
      >
        <Pressable
          onPress={() => router.back()}
          className="flex-row items-center mb-3"
        >
          <Ionicons name="arrow-back" size={22} color="#2563eb" />
          <Text className="text-sm font-semibold text-blue-600 ml-1">Retour</Text>
        </Pressable>

        <Header
          title="Annuaire des Réparateurs"
          subtitle="Consultez les artisans réparateurs vérifiés par RepareX au Maroc."
        />

        <View className="mb-4">
          <Input
            placeholder="Rechercher par nom, ville ou spécialité..."
            value={search}
            onChangeText={setSearch}
            icon={<Ionicons name="search" size={20} color="#94a3b8" />}
          />
        </View>

        <View className="gap-3">
          {repairers.map((pro) => (
            <Pressable
              key={pro.id}
              onPress={() =>
                router.push({
                  pathname: '/(client)/repairer/[id]',
                  params: { id: pro.id },
                })
              }
            >
              <Card className="active:bg-slate-50">
                <View className="flex-row items-start justify-between mb-2">
                  <View className="flex-row items-center gap-3">
                    <View className="w-12 h-12 rounded-xl bg-blue-100 items-center justify-center">
                      <Ionicons name="person" size={24} color="#2563eb" />
                    </View>
                    <View>
                      <View className="flex-row items-center gap-1.5">
                        <Text className="text-base font-bold text-slate-900">
                          {pro.name}
                        </Text>
                        {pro.verified && (
                          <Ionicons name="checkmark-circle" size={16} color="#059669" />
                        )}
                      </View>
                      <Text className="text-xs text-slate-500">{pro.specialty}</Text>
                    </View>
                  </View>
                  <Badge label="Certifié" variant="success" />
                </View>

                <View className="flex-row items-center justify-between pt-3 border-t border-slate-100 mt-2">
                  <View className="flex-row items-center gap-1">
                    <Ionicons name="location-outline" size={15} color="#64748b" />
                    <Text className="text-xs text-slate-600 font-medium">
                      {pro.city}
                    </Text>
                  </View>

                  <View className="flex-row items-center gap-1">
                    <Ionicons name="star" size={15} color="#f59e0b" />
                    <Text className="text-xs font-bold text-slate-800">
                      {pro.rating} ({pro.reviews})
                    </Text>
                  </View>
                </View>
              </Card>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
