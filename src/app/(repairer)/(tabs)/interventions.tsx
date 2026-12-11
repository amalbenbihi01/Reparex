import { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Header, Card, Badge } from '@/components/ui';

export default function RepairerInterventionsScreen() {
  const [filter, setFilter] = useState<'all' | 'active' | 'done'>('all');

  const interventions = [
    {
      id: 'int-1',
      title: 'Remplacement écran iPhone 13 Pro',
      client: 'Kenza Alaoui',
      phone: '06 55 12 34 56',
      city: 'Casablanca (Maârif)',
      date: 'Aujourd’hui à 16:00',
      price: '550 DH',
      status: 'En cours',
      badgeVariant: 'primary' as const,
    },
    {
      id: 'int-2',
      title: 'Nettoyage ventilateur & pâte thermique Dell XPS',
      client: 'Mehdi Naciri',
      phone: '06 77 98 45 12',
      city: 'Casablanca (Sidi Maarouf)',
      date: 'Demain à 10:30',
      price: '300 DH',
      status: 'Acceptée',
      badgeVariant: 'secondary' as const,
    },
    {
      id: 'int-3',
      title: 'Changement pompe vidange lave-linge Bosch',
      client: 'Driss Fassi',
      phone: '06 61 33 22 11',
      city: 'Casablanca (Bourgogne)',
      date: 'Hier à 15:00',
      price: '420 DH',
      status: 'Terminée',
      badgeVariant: 'success' as const,
    },
  ];

  const filtered = interventions.filter((item) => {
    if (filter === 'active') return item.status === 'En cours' || item.status === 'Acceptée';
    if (filter === 'done') return item.status === 'Terminée';
    return true;
  });

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: '#f8fafc' }}>
      <ScrollView
        contentContainerClassName="p-5 pb-12"
        showsVerticalScrollIndicator={false}
      >
        <Header
          title="Interventions"
          subtitle="Suivez vos réparations acceptées"
        />

        {/* Filtres simples */}
        <View className="flex-row gap-2 mb-4 bg-slate-100 p-1 rounded-xl">
          <Pressable
            onPress={() => setFilter('all')}
            className={`flex-1 py-2 rounded-lg items-center ${
              filter === 'all' ? 'bg-white shadow-sm' : ''
            }`}
          >
            <Text
              className={`text-xs font-bold ${
                filter === 'all' ? 'text-amber-600' : 'text-slate-500'
              }`}
            >
              Toutes (3)
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setFilter('active')}
            className={`flex-1 py-2 rounded-lg items-center ${
              filter === 'active' ? 'bg-white shadow-sm' : ''
            }`}
          >
            <Text
              className={`text-xs font-bold ${
                filter === 'active' ? 'text-amber-600' : 'text-slate-500'
              }`}
            >
              En cours (2)
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setFilter('done')}
            className={`flex-1 py-2 rounded-lg items-center ${
              filter === 'done' ? 'bg-white shadow-sm' : ''
            }`}
          >
            <Text
              className={`text-xs font-bold ${
                filter === 'done' ? 'text-amber-600' : 'text-slate-500'
              }`}
            >
              Terminées (1)
            </Text>
          </Pressable>
        </View>

        {/* Liste des interventions */}
        <View className="gap-3">
          {filtered.map((item) => (
            <Card key={item.id} className="border border-slate-200">
              <View className="flex-row items-start justify-between mb-2">
                <View className="flex-1 pr-2">
                  <Text className="text-base font-bold text-slate-900">
                    {item.title}
                  </Text>
                  <Text className="text-xs text-slate-500 mt-0.5">
                    Client : {item.client} • {item.phone}
                  </Text>
                </View>
                <Badge label={item.status} variant={item.badgeVariant} />
              </View>

              <View className="flex-row items-center justify-between pt-3 border-t border-slate-100 mt-2">
                <View className="flex-row items-center gap-1.5">
                  <Ionicons name="calendar-outline" size={15} color="#64748b" />
                  <Text className="text-xs text-slate-600 font-medium">
                    {item.date}
                  </Text>
                </View>

                <View className="flex-row items-center gap-1">
                  <Text className="text-xs text-slate-400">Tarif convenu :</Text>
                  <Text className="text-sm font-extrabold text-amber-600">
                    {item.price}
                  </Text>
                </View>
              </View>
            </Card>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
