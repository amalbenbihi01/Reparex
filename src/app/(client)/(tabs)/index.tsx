import { useState } from 'react';
import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Header, Button, Input } from '@/components/ui';

const repairerAvatar = require('../../../../assets/images/repairer-avatar.jpg');

export default function ClientHomeScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');

  // Catégories populaires en raccourci
  const popularCategories = [
    { id: 'smartphones', name: 'Smartphones', icon: 'phone-portrait-outline' },
    { id: 'electro', name: 'Électroménager', icon: 'tv-outline' },
    { id: 'plumbing', name: 'Plomberie', icon: 'water-outline' },
    { id: 'ac', name: 'Climatisation', icon: 'snow-outline' },
  ];

  // Aperçu de réparateurs fictifs
  const featuredRepairers = [
    {
      id: '1',
      name: 'Youssef El Alami',
      specialty: 'Smartphones & PC',
      city: 'Casablanca',
      rating: 4.9,
    },
    {
      id: '2',
      name: 'Hassan Amrani',
      specialty: 'Électroménager & Clim',
      city: 'Rabat',
      rating: 4.8,
    },
  ];

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: '#f8fafc' }}>
      <ScrollView
        contentContainerClassName="p-5 pb-12"
        showsVerticalScrollIndicator={false}
      >
        {/* En-tête Client */}
        <View className="mb-4">
          <Text className="text-sm font-medium text-slate-500">Bonjour</Text>
          <Text className="text-2xl font-extrabold text-slate-900">
            Repare<Text className="text-amber-500">X</Text>
          </Text>
        </View>

        {/* Barre de recherche */}
        <View className="mb-5">
          <Input
            placeholder="Que souhaitez-vous réparer ?"
            value={search}
            onChangeText={setSearch}
            icon={<Ionicons name="search" size={20} color="#64748b" />}
          />
        </View>

        {/* Action principale : Créer une demande */}
        <View
          style={{ backgroundColor: '#eff6ff', borderColor: '#bfdbfe', borderWidth: 1 }}
          className="rounded-2xl p-5 mb-6"
        >
          <Text
            style={{ color: '#1e3a8a' }}
            className="text-lg font-extrabold mb-1.5"
          >
            Un appareil en panne ?
          </Text>
          <Text
            style={{ color: '#1e293b' }}
            className="text-[15px] font-medium leading-6 mb-4"
          >
            Décrivez votre problème et recevez des devis gratuits.
          </Text>
          <Button
            title="Créer une demande"
            variant="secondary"
            onPress={() => router.push('/(client)/create-request')}
            icon={<Ionicons name="add-circle-outline" size={20} color="#ffffff" />}
          />
        </View>

        {/* Catégories populaires */}
        <View className="mb-6">
          <View className="flex-row items-center justify-between mb-3">
            <Header title="Catégories" className="mb-0 flex-1 pr-2" />
            <Pressable
              onPress={() => router.push('/(client)/(tabs)/categories')}
              className="shrink-0 py-1"
            >
              <Text className="text-xs font-bold text-blue-600">Voir tout</Text>
            </Pressable>
          </View>

          <View className="flex-row flex-wrap gap-2.5">
            {popularCategories.map((cat) => (
              <Pressable
                key={cat.id}
                onPress={() => router.push('/(client)/(tabs)/categories')}
                className="flex-1 min-w-[45%] bg-white p-3.5 rounded-xl border border-slate-200 flex-row items-center gap-2.5 active:bg-slate-50"
              >
                <View className="w-9 h-9 rounded-lg bg-blue-50 items-center justify-center">
                  <Ionicons name={cat.icon as any} size={18} color="#2563eb" />
                </View>
                <Text className="text-sm font-bold text-slate-800 flex-1" numberOfLines={1}>
                  {cat.name}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Réparateurs recommandés */}
        <View>
          <View className="flex-row items-center justify-between mb-3">
            <Header title="Réparateurs" className="mb-0 flex-1 pr-2" />
            <Pressable
              onPress={() => router.push('/(client)/repairers')}
              className="shrink-0 py-1"
            >
              <Text className="text-xs font-bold text-blue-600">Tous les pros</Text>
            </Pressable>
          </View>

          <View className="gap-3">
            {featuredRepairers.map((rep) => (
              <Pressable
                key={rep.id}
                onPress={() =>
                  router.push({ pathname: '/(client)/repairer/[id]', params: { id: rep.id } })
                }
              >
                <View className="bg-white rounded-2xl p-4 border border-slate-200">
                  <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center gap-3 flex-1 pr-2">
                      <Image
                        source={repairerAvatar}
                        style={{ width: 48, height: 48, borderRadius: 24 }}
                        resizeMode="cover"
                      />
                      <View className="flex-1">
                        <Text className="text-base font-bold text-slate-900">
                          {rep.name}
                        </Text>
                        <Text className="text-xs text-slate-600 mt-0.5">
                          {rep.specialty} • {rep.city}
                        </Text>
                      </View>
                    </View>
                    <View className="flex-row items-center gap-1 shrink-0">
                      <Ionicons name="star" size={14} color="#f59e0b" />
                      <Text className="text-xs font-bold text-slate-800">{rep.rating}</Text>
                    </View>
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
