import { useState } from 'react';
import { View, Text, ScrollView, Pressable, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Card, Header, Badge } from '@/components/ui';

export default function RepairerDashboardScreen() {
  const router = useRouter();
  const [isAvailable, setIsAvailable] = useState(true);

  const stats = [
    { label: 'Demandes', value: '18', color: 'text-blue-600' },
    { label: 'Devis', value: '12', color: 'text-amber-600' },
    { label: 'En cours', value: '4', color: 'text-emerald-600' },
  ];

  const recentRequests = [
    {
      id: '201',
      clientName: 'Amine K.',
      title: 'Écran iPhone 14 Pro Max fissuré',
      city: 'Casablanca',
      urgency: 'Urgent',
      urgencyVariant: 'warning' as const,
      time: 'Il y a 15 min',
    },
    {
      id: '202',
      clientName: 'Fatima Z.',
      title: 'Batterie MacBook Pro gonflée',
      city: 'Casablanca',
      urgency: 'Normal',
      urgencyVariant: 'neutral' as const,
      time: 'Il y a 1h',
    },
  ];

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: '#f8fafc' }}>
      <ScrollView
        contentContainerClassName="p-5 pb-12"
        showsVerticalScrollIndicator={false}
      >
        {/* En-tête */}
        <View className="mb-4">
          <Text className="text-xs font-bold text-amber-600 uppercase">
            Espace Réparateur
          </Text>
          <Text className="text-2xl font-extrabold text-slate-900">
            Tableau de bord
          </Text>
        </View>

        {/* Statut Disponibilité */}
        <Card className="mb-5 flex-row items-center justify-between p-4 border-slate-200">
          <View className="flex-row items-center gap-3 flex-1 pr-2">
            <View
              className={`w-3 h-3 rounded-full shrink-0 ${
                isAvailable ? 'bg-emerald-500' : 'bg-slate-400'
              }`}
            />
            <View className="flex-1">
              <Text className="text-sm font-bold text-slate-900">
                {isAvailable ? 'Disponible' : 'Indisponible'}
              </Text>
              <Text className="text-xs text-slate-500">
                {isAvailable ? 'Visible par les clients' : 'Mode pause activé'}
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

        {/* Statistiques simples */}
        <View className="flex-row gap-2.5 mb-6">
          {stats.map((s, idx) => (
            <View
              key={idx}
              className="flex-1 bg-white p-3.5 rounded-xl border border-slate-200 items-center"
            >
              <Text className={`text-xl font-extrabold ${s.color}`}>{s.value}</Text>
              <Text className="text-xs text-slate-600 font-medium mt-0.5">
                {s.label}
              </Text>
            </View>
          ))}
        </View>

        {/* Demandes récentes */}
        <View>
          <View className="flex-row items-center justify-between mb-3">
            <Header title="Demandes récentes" className="mb-0 flex-1 pr-2" />
            <Pressable
              onPress={() => router.push('/(repairer)/(tabs)/requests')}
              className="shrink-0 py-1"
            >
              <Text className="text-xs font-bold text-amber-600">Voir tout</Text>
            </Pressable>
          </View>

          <View className="gap-3">
            {recentRequests.map((req) => (
              <Pressable
                key={req.id}
                onPress={() =>
                  router.push({
                    pathname: '/(repairer)/request/[id]',
                    params: { id: req.id },
                  })
                }
              >
                <Card className="p-4 active:bg-slate-50">
                  <View className="flex-row items-start justify-between mb-2">
                    <View className="flex-1 pr-2">
                      <Text className="text-base font-bold text-slate-900">
                        {req.title}
                      </Text>
                      <Text className="text-xs text-slate-500 mt-0.5">
                        {req.clientName} • {req.city} • {req.time}
                      </Text>
                    </View>
                    <Badge label={req.urgency} variant={req.urgencyVariant} />
                  </View>

                  <View className="flex-row items-center justify-end pt-2 border-t border-slate-100 mt-1">
                    <Text className="text-xs font-bold text-amber-700 mr-1">
                      Voir détails
                    </Text>
                    <Ionicons name="chevron-forward" size={12} color="#b45309" />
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
