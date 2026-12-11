import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Header, Card, Badge, Button } from '@/components/ui';

export default function MyRequestsScreen() {
  const router = useRouter();

  // Liste de demandes fictives couvrant tous les statuts demandés
  const requests = [
    {
      id: '101',
      title: 'Écran iPhone 13 fissuré',
      category: 'Smartphones',
      city: 'Casablanca',
      date: 'Hier, 14:30',
      status: 'Devis reçus',
      badgeVariant: 'secondary' as const,
      quotesCount: 3,
    },
    {
      id: '102',
      title: 'Machine à laver Samsung ne vidange plus',
      category: 'Électroménager',
      city: 'Rabat',
      date: '02 Nov 2026',
      status: 'En cours',
      badgeVariant: 'primary' as const,
      quotesCount: 1,
    },
    {
      id: '103',
      title: 'Fuite sous évier cuisine',
      category: 'Plomberie',
      city: 'Marrakech',
      date: '28 Oct 2026',
      status: 'Terminée',
      badgeVariant: 'success' as const,
      quotesCount: 2,
    },
    {
      id: '104',
      title: 'Climatiseur split ne souffle plus d’air froid',
      category: 'Climatisation',
      city: 'Tanger',
      date: 'Aujourd’hui, 10:15',
      status: 'En attente',
      badgeVariant: 'neutral' as const,
      quotesCount: 0,
    },
  ];

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: '#f8fafc' }}>
      <ScrollView
        contentContainerClassName="p-5 pb-12"
        showsVerticalScrollIndicator={false}
      >
        <Header
          title="Mes demandes"
          subtitle="Suivez l'état de vos réparations"
        />

        <View className="mb-4">
          <Button
            title="Créer une demande"
            variant="primary"
            onPress={() => router.push('/(client)/create-request')}
            icon={<Ionicons name="add-circle-outline" size={20} color="#ffffff" />}
          />
        </View>

        <View className="gap-3">
          {requests.map((item) => (
            <Pressable
              key={item.id}
              onPress={() =>
                router.push({
                  pathname: '/(client)/request/[id]',
                  params: { id: item.id },
                })
              }
            >
              <Card className="active:bg-slate-50">
                <View className="flex-row items-start justify-between mb-2">
                  <View className="flex-1 pr-2">
                    <Text className="text-base font-bold text-slate-900 mb-0.5">
                      {item.title}
                    </Text>
                    <Text className="text-xs text-slate-500">
                      {item.category} • {item.city} • {item.date}
                    </Text>
                  </View>
                  <Badge label={item.status} variant={item.badgeVariant} />
                </View>

                <View className="flex-row items-center justify-between pt-2.5 border-t border-slate-100 mt-1">
                  <Text className="text-xs font-semibold text-blue-600">
                    {item.quotesCount > 0
                      ? `${item.quotesCount} devis reçu(s)`
                      : 'En attente de devis'}
                  </Text>
                  <Text className="text-xs font-bold text-slate-700">
                    Voir détails →
                  </Text>
                </View>
              </Card>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
