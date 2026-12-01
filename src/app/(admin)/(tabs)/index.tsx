import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Card, Header, Badge, Button } from '@/components/ui';

export default function AdminDashboardScreen() {
  const router = useRouter();

  // Métriques globales de la plateforme
  const stats = [
    { label: 'Total Clients', value: '1 248', growth: '+14% ce mois', icon: 'person', color: '#2563eb', bg: 'bg-blue-100' },
    { label: 'Réparateurs Pro', value: '186', growth: '14 en attente', icon: 'construct', color: '#d97706', bg: 'bg-amber-100' },
    { label: 'Demandes totales', value: '3 412', growth: '94% traitées', icon: 'file-tray-full', color: '#4f46e5', bg: 'bg-indigo-100' },
    { label: 'Interventions', value: '2 890', growth: '1.2M DH volume', icon: 'checkmark-done-circle', color: '#059669', bg: 'bg-emerald-100' },
  ];

  // Événements récents du flux d'activité
  const recentActivities = [
    {
      id: 'act-1',
      type: 'report',
      title: 'Nouveau signalement client',
      subtitle: 'Kenza A. signale un retard sur devis #q2',
      time: 'Il y a 10 min',
      icon: 'alert-circle',
      iconColor: '#dc2626',
      badge: 'Urgent',
      badgeVariant: 'warning' as const,
    },
    {
      id: 'act-2',
      type: 'repairer',
      title: 'Candidature artisan reçue',
      subtitle: 'Atelier Fès High-Tech (Électronique)',
      time: 'Il y a 35 min',
      icon: 'shield-checkmark',
      iconColor: '#d97706',
      badge: 'En attente',
      badgeVariant: 'secondary' as const,
    },
    {
      id: 'act-3',
      type: 'request',
      title: 'Intervention terminée avec succès',
      subtitle: 'Réparation Climatiseur LG (Marrakech) • 450 DH',
      time: 'Il y a 1h',
      icon: 'checkmark-circle',
      iconColor: '#059669',
      badge: 'Clôturé',
      badgeVariant: 'success' as const,
    },
    {
      id: 'act-4',
      type: 'user',
      title: 'Nouveau client inscrit',
      subtitle: 'Tariq Mansouri (Tanger)',
      time: 'Il y a 2h',
      icon: 'person-add',
      iconColor: '#2563eb',
      badge: 'Nouveau',
      badgeVariant: 'primary' as const,
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView
        contentContainerClassName="p-5 pb-8"
        showsVerticalScrollIndicator={false}
      >
        {/* En-tête Superviseur Admin */}
        <View className="flex-row items-center justify-between mb-4">
          <View>
            <Text className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
              Administration Système
            </Text>
            <Text className="text-2xl font-extrabold text-slate-900">
              Supervision Repare<Text className="text-amber-500">X</Text>
            </Text>
            <Text className="text-xs text-slate-500 mt-0.5">
              Plateforme active sur tout le Maroc 🇲🇦
            </Text>
          </View>
          <View className="w-11 h-11 rounded-2xl bg-indigo-600 items-center justify-center shadow-md shadow-indigo-500/30">
            <Ionicons name="shield-half" size={24} color="#ffffff" />
          </View>
        </View>

        {/* Indicateur de santé de la plateforme */}
        <Card className="mb-5 p-3.5 bg-indigo-50 border-indigo-200 flex-row items-center justify-between">
          <View className="flex-row items-center gap-2.5">
            <View className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
            <Text className="text-xs font-bold text-indigo-950">
              Serveurs & Passerelles SMS / Notifications : 100% Opérationnels
            </Text>
          </View>
          <Badge label="En ligne" variant="success" />
        </Card>

        {/* 4 Indicateurs Clés (KPIs) */}
        <View className="mb-6">
          <Header
            title="Indicateurs de Performance"
            subtitle="Données d'activité consolidées au niveau national"
            className="mb-3"
          />

          <View className="flex-row flex-wrap gap-2.5">
            {stats.map((item, idx) => (
              <View
                key={idx}
                className="flex-1 min-w-[45%] bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm"
              >
                <View className="flex-row items-center justify-between mb-2">
                  <View className={`w-9 h-9 rounded-xl ${item.bg} items-center justify-center`}>
                    <Ionicons name={item.icon as any} size={20} color={item.color} />
                  </View>
                  <Text className="text-[11px] font-bold text-emerald-600">{item.growth}</Text>
                </View>
                <Text className="text-2xl font-extrabold text-slate-900">{item.value}</Text>
                <Text className="text-xs font-semibold text-slate-500 mt-0.5">{item.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Actions Rapides Administrateur */}
        <View className="mb-6">
          <Header
            title="Gestion Rapide"
            subtitle="Accès direct aux modules de contrôle"
            className="mb-3"
          />

          <View className="flex-row gap-2.5">
            <Pressable
              onPress={() => router.push('/(admin)/(tabs)/users' as any)}
              className="flex-1 bg-white p-3.5 rounded-xl border border-slate-200 items-center active:bg-slate-50"
            >
              <Ionicons name="people" size={22} color="#2563eb" />
              <Text className="text-xs font-bold text-slate-800 mt-1.5">Utilisateurs</Text>
              <Text className="text-[10px] text-slate-400">Valider / Suspendre</Text>
            </Pressable>

            <Pressable
              onPress={() => router.push('/(admin)/(tabs)/requests' as any)}
              className="flex-1 bg-white p-3.5 rounded-xl border border-slate-200 items-center active:bg-slate-50"
            >
              <Ionicons name="file-tray-full" size={22} color="#4f46e5" />
              <Text className="text-xs font-bold text-slate-800 mt-1.5">Demandes</Text>
              <Text className="text-[10px] text-slate-400">Suivi national</Text>
            </Pressable>

            <Pressable
              onPress={() => router.push('/(admin)/(tabs)/reports' as any)}
              className="flex-1 bg-white p-3.5 rounded-xl border border-slate-200 items-center active:bg-slate-50"
            >
              <Ionicons name="alert-circle" size={22} color="#dc2626" />
              <Text className="text-xs font-bold text-slate-800 mt-1.5">Litiges</Text>
              <Text className="text-[10px] text-red-500 font-semibold">2 à traiter</Text>
            </Pressable>
          </View>
        </View>

        {/* Activités Récentes en Direct */}
        <View className="mb-3">
          <View className="flex-row items-center justify-between mb-3">
            <Header
              title="Activités Récentes"
              subtitle="Journal des derniers événements sur la plateforme"
              className="mb-0"
            />
          </View>

          <View className="gap-2.5">
            {recentActivities.map((act) => (
              <Card key={act.id} className="p-3.5">
                <View className="flex-row items-start justify-between">
                  <View className="flex-row items-start gap-3 flex-1 pr-2">
                    <View className="w-9 h-9 rounded-xl bg-slate-100 items-center justify-center mt-0.5">
                      <Ionicons name={act.icon as any} size={18} color={act.iconColor} />
                    </View>
                    <View className="flex-1">
                      <Text className="text-sm font-bold text-slate-900">{act.title}</Text>
                      <Text className="text-xs text-slate-500 mt-0.5 leading-4">{act.subtitle}</Text>
                      <Text className="text-[10px] text-slate-400 mt-1 font-medium">{act.time}</Text>
                    </View>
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
