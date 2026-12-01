import { useState } from 'react';
import { View, Text, ScrollView, Pressable, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Card, Header, Badge, Button } from '@/components/ui';

export default function RepairerDashboardScreen() {
  const router = useRouter();
  const [isAvailable, setIsAvailable] = useState(true);

  // Statistiques d'activité
  const stats = [
    { label: 'Demandes reçues', value: '18', icon: 'mail-unread-outline', color: '#2563eb' },
    { label: 'Devis envoyés', value: '12', icon: 'document-text-outline', color: '#d97706' },
    { label: 'En cours', value: '4', icon: 'construct-outline', color: '#059669' },
  ];

  // Demandes récentes reçues
  const recentRequests = [
    {
      id: '201',
      clientName: 'Amine K.',
      title: 'Écran iPhone 14 Pro Max fissuré',
      category: 'Smartphones',
      city: 'Casablanca (Gauthier)',
      distance: '2.5 km',
      urgency: 'Urgent',
      urgencyVariant: 'warning' as const,
      time: 'Il y a 15 min',
    },
    {
      id: '202',
      clientName: 'Fatima Z.',
      title: 'Batterie MacBook Pro gonflée',
      category: 'Informatique',
      city: 'Casablanca (Maârif)',
      distance: '1.2 km',
      urgency: 'Normal',
      urgencyVariant: 'neutral' as const,
      time: 'Il y a 1h',
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView
        contentContainerClassName="p-5 pb-8"
        showsVerticalScrollIndicator={false}
      >
        {/* En-tête Pro */}
        <View className="flex-row items-center justify-between mb-4">
          <View>
            <Text className="text-xs font-bold text-amber-600 uppercase tracking-wider">
              Espace Réparateur Pro
            </Text>
            <Text className="text-2xl font-extrabold text-slate-900">
              Youssef El Alami
            </Text>
          </View>
          <View className="w-10 h-10 rounded-full bg-amber-100 items-center justify-center">
            <Ionicons name="construct" size={20} color="#d97706" />
          </View>
        </View>

        {/* Statut Disponibilité */}
        <Card className="mb-5 flex-row items-center justify-between p-4 border-slate-200">
          <View className="flex-row items-center gap-3">
            <View
              className={`w-3.5 h-3.5 rounded-full ${
                isAvailable ? 'bg-emerald-500' : 'bg-slate-400'
              }`}
            />
            <View>
              <Text className="text-sm font-bold text-slate-900">
                Statut : {isAvailable ? 'Disponible pour interventions' : 'Indisponible (En pause)'}
              </Text>
              <Text className="text-xs text-slate-500">
                {isAvailable
                  ? 'Vous recevez les alertes des clients proches'
                  : 'Vos coordonnées sont masquées'}
              </Text>
            </View>
          </View>

          <Switch
            value={isAvailable}
            onValueChange={setIsAvailable}
            trackColor={{ false: '#cbd5e1', true: '#fde68a' }}
            thumbColor={isAvailable ? '#d97706' : '#f8fafc'}
          />
        </Card>

        {/* Statistiques Métriques */}
        <View className="flex-row gap-2.5 mb-6">
          {stats.map((s, idx) => (
            <View
              key={idx}
              className="flex-1 bg-white p-3.5 rounded-2xl border border-slate-200/80 items-center shadow-sm"
            >
              <Ionicons name={s.icon as any} size={22} color={s.color} />
              <Text className="text-xl font-extrabold text-slate-900 mt-1">
                {s.value}
              </Text>
              <Text className="text-[11px] text-slate-500 text-center font-medium">
                {s.label}
              </Text>
            </View>
          ))}
        </View>

        {/* Demandes récentes reçues */}
        <View className="mb-4">
          <View className="flex-row items-center justify-between mb-3">
            <Header
              title="Demandes à proximité"
              subtitle="Clients en attente d'un devis dans votre rayon"
              className="mb-0"
            />
            <Pressable onPress={() => router.push('/(repairer)/(tabs)/requests')}>
              <Text className="text-xs font-bold text-amber-600">Voir tout</Text>
            </Pressable>
          </View>

          <View className="gap-3">
            {recentRequests.map((req) => (
              <Card key={req.id}>
                <View className="flex-row items-start justify-between mb-2">
                  <View className="flex-1 pr-2">
                    <Text className="text-base font-bold text-slate-900">
                      {req.title}
                    </Text>
                    <Text className="text-xs text-slate-500 mt-0.5">
                      Client : {req.clientName} • {req.time}
                    </Text>
                  </View>
                  <Badge label={req.urgency} variant={req.urgencyVariant} />
                </View>

                <View className="flex-row items-center justify-between pt-3 border-t border-slate-100 mt-2">
                  <View className="flex-row items-center gap-1">
                    <Ionicons name="location-outline" size={15} color="#94a3b8" />
                    <Text className="text-xs text-slate-600">
                      {req.city} ({req.distance})
                    </Text>
                  </View>

                  <Pressable
                    onPress={() =>
                      router.push({
                        pathname: '/(repairer)/request/[id]',
                        params: { id: req.id },
                      })
                    }
                    className="flex-row items-center py-1.5 px-3 bg-amber-50 rounded-lg active:bg-amber-100"
                  >
                    <Text className="text-xs font-bold text-amber-700 mr-1">
                      Voir détails
                    </Text>
                    <Ionicons name="chevron-forward" size={12} color="#b45309" />
                  </Pressable>
                </View>
              </Card>
            ))}
          </View>
        </View>

        {/* Bannière d'accès rapide */}
        <Card className="bg-amber-500 border-0 p-5 mt-2">
          <Text className="text-lg font-bold text-white mb-1">
            Besoin de nouveaux clients ?
          </Text>
          <Text className="text-xs text-amber-100 mb-3 leading-4">
            Parcourez la liste complète des pannes publiées au Maroc et proposez vos tarifs en quelques secondes.
          </Text>
          <Button
            title="Consulter les demandes disponibles"
            variant="primary"
            className="bg-slate-900 border-slate-900"
            onPress={() => router.push('/(repairer)/(tabs)/requests')}
            icon={<Ionicons name="search-outline" size={18} color="#ffffff" />}
          />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}
