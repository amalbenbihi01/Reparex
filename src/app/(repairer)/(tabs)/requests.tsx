import { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Header, Card, Badge, Input } from '@/components/ui';

export default function RepairerRequestsScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');

  const requests = [
    {
      id: '201',
      client: 'Amine Kaddouri',
      title: 'Écran iPhone 14 Pro Max fissuré',
      category: 'Smartphones et électronique',
      city: 'Casablanca (Gauthier)',
      distance: '2.5 km',
      date: 'Il y a 15 min',
      urgency: 'Urgent',
      urgencyVariant: 'warning' as const,
      description: 'Chute sur le trottoir. Verre brisé, tactile fonctionne encore.',
    },
    {
      id: '202',
      client: 'Fatima Zahra',
      title: 'Batterie MacBook Pro gonflée',
      category: 'Informatique',
      city: 'Casablanca (Maârif)',
      distance: '1.2 km',
      date: 'Il y a 1h',
      urgency: 'Normal',
      urgencyVariant: 'neutral' as const,
      description: 'Le trackpad ne clique plus à cause du gonflement de la batterie.',
    },
    {
      id: '203',
      client: 'Omar Tazi',
      title: 'Machine à laver LG affiche erreur dE',
      category: 'Électroménager',
      city: 'Casablanca (Ain Diab)',
      distance: '4.8 km',
      date: 'Il y a 3h',
      urgency: 'Urgent',
      urgencyVariant: 'warning' as const,
      description: 'La porte ne se verrouille plus au démarrage du programme.',
    },
    {
      id: '204',
      client: 'Nadia B.',
      title: 'Connecteur de charge Samsung S23 bloqué',
      category: 'Smartphones et électronique',
      city: 'Casablanca (Bourgogne)',
      distance: '3.1 km',
      date: 'Hier',
      urgency: 'Normal',
      urgencyVariant: 'neutral' as const,
      description: 'Le câble USB-C ne rentre plus complètement, problème d’oxydation ou saleté.',
    },
  ];

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: '#f8fafc' }}>
      <ScrollView
        contentContainerClassName="p-5 pb-12"
        showsVerticalScrollIndicator={false}
      >
        <Header
          title="Demandes reçues"
          subtitle="Consultez les pannes et proposez un devis"
        />

        <View className="mb-4">
          <Input
            placeholder="Filtrer par appareil, quartier..."
            value={search}
            onChangeText={setSearch}
            icon={<Ionicons name="search" size={20} color="#64748b" />}
          />
        </View>

        <View className="gap-3.5">
          {requests.map((item) => (
            <Pressable
              key={item.id}
              onPress={() =>
                router.push({
                  pathname: '/(repairer)/request/[id]',
                  params: { id: item.id },
                })
              }
            >
              <Card className="active:bg-slate-50 border border-slate-200">
                <View className="flex-row items-start justify-between mb-2">
                  <View className="flex-1 pr-2">
                    <Text className="text-base font-bold text-slate-900">
                      {item.title}
                    </Text>
                    <Text className="text-xs text-slate-400 mt-0.5">
                      {item.category} • {item.date}
                    </Text>
                  </View>
                  <Badge label={item.urgency} variant={item.urgencyVariant} />
                </View>

                <Text className="text-sm text-slate-600 leading-5 mb-3">
                  {item.description}
                </Text>

                <View className="flex-row items-center justify-between pt-3 border-t border-slate-100">
                  <View className="flex-row items-center gap-1">
                    <Ionicons name="location-outline" size={15} color="#64748b" />
                    <Text className="text-xs text-slate-600 font-medium">
                      {item.city} ({item.distance})
                    </Text>
                  </View>

                  <View className="flex-row items-center py-1.5 px-3 bg-amber-500 rounded-lg">
                    <Text className="text-xs font-bold text-white mr-1">
                      Proposer devis
                    </Text>
                    <Ionicons name="arrow-forward" size={12} color="#ffffff" />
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
