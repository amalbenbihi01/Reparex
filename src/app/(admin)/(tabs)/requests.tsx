import { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Header, Card, Badge, Input, Button } from '@/components/ui';

export default function AdminRequestsScreen() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'quotes' | 'in_progress' | 'completed'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const [requestsList, setRequestsList] = useState([
    {
      id: 'req-101',
      title: 'Écran iPhone 13 fissuré',
      client: 'Salma Bennani',
      city: 'Casablanca (Maârif)',
      category: 'Smartphones et électronique',
      date: 'Hier à 14:30',
      urgency: 'Normal',
      status: 'Devis reçus',
      statusCode: 'quotes',
      badgeVariant: 'secondary' as const,
      description: 'Tactile partiellement fonctionnel suite à une chute, bandes noires sur l’afficheur OLED.',
      quotesReceived: 3,
      assignedRepairer: 'En attente de choix client',
    },
    {
      id: 'req-102',
      title: 'Machine à laver Samsung ne vidange plus',
      client: 'Kenza Alaoui',
      city: 'Rabat (Agdal)',
      category: 'Électroménager',
      date: '02 Nov 2026',
      urgency: 'Urgent',
      status: 'En cours',
      statusCode: 'in_progress',
      badgeVariant: 'primary' as const,
      description: 'Code erreur 5E affiché au moment de l’essorage. Eau stagnante dans la cuve.',
      quotesReceived: 1,
      assignedRepairer: 'Hassan Amrani (420 DH)',
    },
    {
      id: 'req-103',
      title: 'Fuite sous évier cuisine et canalisation bouchée',
      client: 'Mehdi Naciri',
      city: 'Marrakech (Guéliz)',
      category: 'Plomberie',
      date: '28 Oct 2026',
      urgency: 'Normal',
      status: 'Terminée',
      statusCode: 'completed',
      badgeVariant: 'success' as const,
      description: 'Changement de joint et débouchage du siphon. Réparation clôturée avec succès.',
      quotesReceived: 2,
      assignedRepairer: 'Rachid Berrada (250 DH)',
    },
    {
      id: 'req-104',
      title: 'Climatiseur split ne souffle plus d’air froid',
      client: 'Omar Tazi',
      city: 'Tanger (Malabata)',
      category: 'Climatisation',
      date: 'Aujourd’hui à 10:15',
      urgency: 'Urgent',
      status: 'En attente',
      statusCode: 'pending',
      badgeVariant: 'neutral' as const,
      description: 'Recharge de gaz R410A nécessaire ou problème de compresseur extérieur.',
      quotesReceived: 0,
      assignedRepairer: 'Aucun devis soumis',
    },
  ]);

  const filtered = requestsList.filter((r) => {
    const matchesStatus = statusFilter === 'all' || r.statusCode === statusFilter;
    const matchesSearch =
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.client.toLowerCase().includes(search.toLowerCase()) ||
      r.city.toLowerCase().includes(search.toLowerCase()) ||
      r.category.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView
        contentContainerClassName="p-5 pb-8"
        showsVerticalScrollIndicator={false}
      >
        <Header
          title="Toutes les Demandes"
          subtitle="Supervisez les pannes publiées par les clients dans tout le Royaume."
        />

        {/* Barre de recherche */}
        <View className="mb-3">
          <Input
            placeholder="Rechercher par panne, client, ville..."
            value={search}
            onChangeText={setSearch}
            icon={<Ionicons name="search" size={20} color="#94a3b8" />}
          />
        </View>

        {/* Filtres de statut */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
          <View className="flex-row gap-2">
            {[
              { id: 'all', label: 'Toutes (4)' },
              { id: 'pending', label: 'En attente (1)' },
              { id: 'quotes', label: 'Devis reçus (1)' },
              { id: 'in_progress', label: 'En cours (1)' },
              { id: 'completed', label: 'Terminées (1)' },
            ].map((f) => (
              <Pressable
                key={f.id}
                onPress={() => setStatusFilter(f.id as any)}
                className={`py-2 px-3.5 rounded-xl border ${
                  statusFilter === f.id
                    ? 'bg-indigo-600 border-indigo-600'
                    : 'bg-white border-slate-200'
                }`}
              >
                <Text
                  className={`text-xs font-bold ${
                    statusFilter === f.id ? 'text-white' : 'text-slate-600'
                  }`}
                >
                  {f.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </ScrollView>

        {/* Liste des demandes */}
        <View className="gap-3">
          {filtered.map((item) => {
            const isExpanded = expandedId === item.id;

            return (
              <Card key={item.id} className="border border-slate-200">
                <Pressable
                  onPress={() => setExpandedId(isExpanded ? null : item.id)}
                  className="active:opacity-80"
                >
                  <View className="flex-row items-start justify-between mb-2">
                    <View className="flex-1 pr-2">
                      <Text className="text-base font-bold text-slate-900" numberOfLines={1}>
                        {item.title}
                      </Text>
                      <Text className="text-xs text-slate-400 mt-0.5">
                        Client : {item.client} • {item.date}
                      </Text>
                    </View>
                    <Badge label={item.status} variant={item.badgeVariant} />
                  </View>

                  <View className="flex-row items-center justify-between pt-2.5 border-t border-slate-100 mt-1">
                    <View className="flex-row items-center gap-1">
                      <Ionicons name="location-outline" size={14} color="#64748b" />
                      <Text className="text-xs text-slate-600 font-medium">{item.city}</Text>
                    </View>
                    <View className="flex-row items-center gap-1">
                      <Text className="text-xs text-indigo-600 font-semibold">
                        {isExpanded ? 'Masquer' : 'Examiner'}
                      </Text>
                      <Ionicons
                        name={isExpanded ? 'chevron-up' : 'chevron-down'}
                        size={14}
                        color="#4f46e5"
                      />
                    </View>
                  </View>
                </Pressable>

                {/* Détails étendus de la demande */}
                {isExpanded && (
                  <View className="mt-3 pt-3 border-t border-slate-200/80 bg-slate-50/70 -mx-5 -mb-5 p-4 rounded-b-2xl gap-2.5">
                    <Text className="text-xs text-slate-700 leading-4 italic">
                      "{item.description}"
                    </Text>

                    <View className="flex-row justify-between pt-1">
                      <Text className="text-xs text-slate-400">Catégorie :</Text>
                      <Text className="text-xs font-semibold text-slate-800">{item.category}</Text>
                    </View>
                    <View className="flex-row justify-between">
                      <Text className="text-xs text-slate-400">Urgence :</Text>
                      <Text className="text-xs font-semibold text-amber-700">{item.urgency}</Text>
                    </View>
                    <View className="flex-row justify-between">
                      <Text className="text-xs text-slate-400">Devis proposés :</Text>
                      <Text className="text-xs font-semibold text-slate-800">{item.quotesReceived} artisan(s)</Text>
                    </View>
                    <View className="flex-row justify-between">
                      <Text className="text-xs text-slate-400">Assignation :</Text>
                      <Text className="text-xs font-bold text-slate-800">{item.assignedRepairer}</Text>
                    </View>
                  </View>
                )}
              </Card>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
