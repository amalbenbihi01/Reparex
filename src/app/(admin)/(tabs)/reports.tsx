import { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Header, Card, Badge, Button } from '@/components/ui';

export default function AdminReportsScreen() {
  const [filter, setFilter] = useState<'all' | 'new' | 'in_progress' | 'resolved'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const [reports, setReports] = useState([
    {
      id: 'rep-1',
      reason: 'Tarif réclamé supérieur au devis',
      reporter: 'Kenza Alaoui (Client)',
      target: 'Atelier Phone Express (Réparateur)',
      date: 'Aujourd’hui à 11:30',
      status: 'Nouveau',
      statusCode: 'new',
      badgeVariant: 'warning' as const,
      city: 'Casablanca',
      description: 'Le réparateur a demandé 150 DH supplémentaires une fois sur place en prétextant un problème de vis rouillée, alors que le devis initial était ferme à 400 DH.',
    },
    {
      id: 'rep-2',
      reason: 'Non-présentation au rendez-vous',
      reporter: 'Mehdi Naciri (Client)',
      target: 'Artisan Dépannage Fès (Réparateur)',
      date: 'Hier à 16:45',
      status: 'En cours',
      statusCode: 'in_progress',
      badgeVariant: 'secondary' as const,
      city: 'Fès',
      description: 'Rendez-vous convenu pour réparation de chauffe-eau entre 14h et 16h. Le réparateur ne s’est pas présenté et n’a pas répondu aux appels.',
    },
    {
      id: 'rep-3',
      reason: 'Pièce de rechange défectueuse',
      reporter: 'Salma Bennani (Client)',
      target: 'Youssef El Alami (Réparateur)',
      date: '10 Nov 2026',
      status: 'Traité',
      statusCode: 'resolved',
      badgeVariant: 'success' as const,
      city: 'Casablanca',
      description: 'Écran de remplacement présentant des lignes après 2 jours. Le réparateur a honoré sa garantie et a remplacé la pièce sans frais.',
    },
  ]);

  const toggleResolve = (id: string) => {
    setReports((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              status: r.status === 'Traité' ? 'En cours' : 'Traité',
              statusCode: r.status === 'Traité' ? 'in_progress' : 'resolved',
              badgeVariant: r.status === 'Traité' ? ('secondary' as const) : ('success' as const),
            }
          : r
      )
    );
  };

  const filtered = reports.filter((r) => {
    if (filter === 'all') return true;
    return r.statusCode === filter;
  });

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView
        contentContainerClassName="p-5 pb-8"
        showsVerticalScrollIndicator={false}
      >
        <Header
          title="Signalements & Litiges"
          subtitle="Modération et résolution des conflits entre clients et artisans."
        />

        {/* Filtres par statut */}
        <View className="flex-row gap-2 mb-4 bg-slate-100 p-1 rounded-xl">
          {[
            { id: 'all', label: 'Tous (3)' },
            { id: 'new', label: 'Nouveau (1)' },
            { id: 'in_progress', label: 'En cours (1)' },
            { id: 'resolved', label: 'Traité (1)' },
          ].map((f) => (
            <Pressable
              key={f.id}
              onPress={() => setFilter(f.id as any)}
              className={`flex-1 py-2 rounded-lg items-center ${
                filter === f.id ? 'bg-white shadow-sm' : ''
              }`}
            >
              <Text
                className={`text-[11px] font-bold ${
                  filter === f.id ? 'text-indigo-600' : 'text-slate-500'
                }`}
              >
                {f.label}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Liste des litiges */}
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
                      <Text className="text-base font-bold text-slate-900">
                        {item.reason}
                      </Text>
                      <Text className="text-xs text-slate-400 mt-0.5">
                        {item.city} • {item.date}
                      </Text>
                    </View>
                    <Badge label={item.status} variant={item.badgeVariant} />
                  </View>

                  <View className="flex-row items-center justify-between pt-2.5 border-t border-slate-100 mt-1">
                    <Text className="text-xs text-slate-600" numberOfLines={1}>
                      De : <Text className="font-semibold">{item.reporter}</Text>
                    </Text>
                    <View className="flex-row items-center gap-1">
                      <Text className="text-xs text-indigo-600 font-semibold">
                        {isExpanded ? 'Fermer' : 'Examiner'}
                      </Text>
                      <Ionicons
                        name={isExpanded ? 'chevron-up' : 'chevron-down'}
                        size={14}
                        color="#4f46e5"
                      />
                    </View>
                  </View>
                </Pressable>

                {/* Détails dépliables */}
                {isExpanded && (
                  <View className="mt-3 pt-3 border-t border-slate-200/80 bg-slate-50/70 -mx-5 -mb-5 p-4 rounded-b-2xl gap-2.5">
                    <Text className="text-xs text-slate-700 leading-4">
                      "{item.description}"
                    </Text>

                    <View className="pt-2 border-t border-slate-200/60 gap-1.5">
                      <View className="flex-row justify-between">
                        <Text className="text-xs text-slate-400">Plaignant :</Text>
                        <Text className="text-xs font-semibold text-slate-800">{item.reporter}</Text>
                      </View>
                      <View className="flex-row justify-between">
                        <Text className="text-xs text-slate-400">Partie visée :</Text>
                        <Text className="text-xs font-semibold text-slate-800">{item.target}</Text>
                      </View>
                    </View>

                    <View className="flex-row gap-2 mt-2 pt-2 border-t border-slate-200">
                      <Button
                        title={item.status === 'Traité' ? 'Rouvrir le litige' : 'Résoudre le litige'}
                        variant={item.status === 'Traité' ? 'secondary' : 'primary'}
                        className="flex-1 py-2 text-xs"
                        onPress={() => toggleResolve(item.id)}
                      />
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
