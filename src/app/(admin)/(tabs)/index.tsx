import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Card, Header, Badge } from '@/components/ui';

export default function AdminDashboardScreen() {
  // Indicateurs principaux
  const stats = [
    { label: 'Clients', value: '1 248', icon: 'person', color: '#2563eb', bg: 'bg-blue-100' },
    { label: 'Réparateurs', value: '186', icon: 'construct', color: '#d97706', bg: 'bg-amber-100' },
    { label: 'Demandes', value: '3 412', icon: 'file-tray-full', color: '#4f46e5', bg: 'bg-indigo-100' },
    { label: 'Interventions', value: '2 890', icon: 'checkmark-done-circle', color: '#059669', bg: 'bg-emerald-100' },
  ];

  // Activités récentes
  const recentActivities = [
    {
      id: 'act-1',
      title: 'Nouveau signalement client',
      subtitle: 'Kenza A. • Retard sur devis',
      time: 'Il y a 10 min',
      badge: 'Urgent',
      badgeVariant: 'warning' as const,
    },
    {
      id: 'act-2',
      title: 'Candidature artisan reçue',
      subtitle: 'Atelier Fès High-Tech • Électronique',
      time: 'Il y a 35 min',
      badge: 'En attente',
      badgeVariant: 'secondary' as const,
    },
    {
      id: 'act-3',
      title: 'Intervention terminée',
      subtitle: 'Climatiseur LG (Marrakech) • 450 DH',
      time: 'Il y a 1h',
      badge: 'Clôturé',
      badgeVariant: 'success' as const,
    },
  ];

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: '#f8fafc' }}>
      <ScrollView
        contentContainerClassName="p-5 pb-12"
        showsVerticalScrollIndicator={false}
      >
        {/* En-tête */}
        <View className="mb-5">
          <Text className="text-xs font-bold text-indigo-600 uppercase">
            Espace Admin
          </Text>
          <Text className="text-2xl font-extrabold text-slate-900">
            Tableau de bord
          </Text>
        </View>

        {/* 4 Indicateurs Clés */}
        <View className="flex-row flex-wrap gap-2.5 mb-6">
          {stats.map((item, idx) => (
            <View
              key={idx}
              className="flex-1 min-w-[45%] bg-white p-3.5 rounded-xl border border-slate-200"
            >
              <View className="flex-row items-center justify-between mb-2">
                <View className={`w-8 h-8 rounded-lg ${item.bg} items-center justify-center`}>
                  <Ionicons name={item.icon as any} size={18} color={item.color} />
                </View>
                <Text className="text-xl font-extrabold text-slate-900">{item.value}</Text>
              </View>
              <Text className="text-xs font-semibold text-slate-600">{item.label}</Text>
            </View>
          ))}
        </View>

        {/* Activités Récentes */}
        <View>
          <Header title="Activités récentes" className="mb-3" />

          <View className="gap-2.5">
            {recentActivities.map((act) => (
              <Card key={act.id} className="p-3.5">
                <View className="flex-row items-start justify-between">
                  <View className="flex-1 pr-2">
                    <Text className="text-sm font-bold text-slate-900">{act.title}</Text>
                    <Text className="text-xs text-slate-500 mt-0.5">{act.subtitle}</Text>
                    <Text className="text-[11px] text-slate-400 mt-1">{act.time}</Text>
                  </View>
                  <Badge label={act.badge} variant={act.badgeVariant} />
                </View>
              </Card>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
