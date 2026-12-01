import { useState } from 'react';
import { View, Text, ScrollView, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Header, Card, Badge, Input, Button } from '@/components/ui';

export default function AdminUsersScreen() {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | 'client' | 'repairer'>('all');
  const [selectedUser, setSelectedUser] = useState<string | null>(null);

  // Liste d'utilisateurs fictifs (Clients et Réparateurs marocains)
  const [users, setUsers] = useState([
    {
      id: 'u-1',
      name: 'Youssef El Alami',
      email: 'youssef.fix@reparex.ma',
      phone: '06 61 22 33 44',
      role: 'repairer',
      roleLabel: 'Réparateur Pro',
      city: 'Casablanca (Maârif)',
      joinedDate: '12 Jan 2026',
      status: 'Actif',
      badgeVariant: 'success' as const,
      completedJobs: 48,
    },
    {
      id: 'u-2',
      name: 'Salma Bennani',
      email: 'salma.bennani@email.ma',
      phone: '06 61 98 76 54',
      role: 'client',
      roleLabel: 'Client',
      city: 'Casablanca (Anfa)',
      joinedDate: '15 Fév 2026',
      status: 'Actif',
      badgeVariant: 'success' as const,
      completedJobs: 6,
    },
    {
      id: 'u-3',
      name: 'Hassan Amrani',
      email: 'hassan.clima@reparex.ma',
      phone: '06 62 11 22 33',
      role: 'repairer',
      roleLabel: 'Réparateur Pro',
      city: 'Rabat (Agdal)',
      joinedDate: '02 Mars 2026',
      status: 'Actif',
      badgeVariant: 'success' as const,
      completedJobs: 32,
    },
    {
      id: 'u-4',
      name: 'Mehdi Naciri',
      email: 'mehdi.naciri@gmail.com',
      phone: '06 77 98 45 12',
      role: 'client',
      roleLabel: 'Client',
      city: 'Marrakech (Guéliz)',
      joinedDate: '28 Avr 2026',
      status: 'Actif',
      badgeVariant: 'success' as const,
      completedJobs: 3,
    },
    {
      id: 'u-5',
      name: 'Atelier Fès High-Tech',
      email: 'contact@fes-tech.ma',
      phone: '05 35 60 70 80',
      role: 'repairer',
      roleLabel: 'Réparateur Pro',
      city: 'Fès (Ville Nouvelle)',
      joinedDate: 'Hier',
      status: 'En attente',
      badgeVariant: 'secondary' as const,
      completedJobs: 0,
    },
    {
      id: 'u-6',
      name: 'Karim Tazi',
      email: 'karim.tazi@hotmail.com',
      phone: '06 50 40 30 20',
      role: 'client',
      roleLabel: 'Client',
      city: 'Tanger (Malabata)',
      joinedDate: '10 Mai 2026',
      status: 'Suspendu',
      badgeVariant: 'warning' as const,
      completedJobs: 1,
    },
  ]);

  const toggleStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === id) {
          const newStatus = u.status === 'Actif' ? 'Suspendu' : 'Actif';
          const newVariant = newStatus === 'Actif' ? ('success' as const) : ('warning' as const);
          return { ...u, status: newStatus, badgeVariant: newVariant };
        }
        return u;
      })
    );
  };

  const filteredUsers = users.filter((u) => {
    const matchesRole = roleFilter === 'all' || u.role === roleFilter;
    const matchesSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.city.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    return matchesRole && matchesSearch;
  });

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView
        contentContainerClassName="p-5 pb-8"
        showsVerticalScrollIndicator={false}
      >
        <Header
          title="Gestion des Utilisateurs"
          subtitle="Supervisez les comptes clients et réparateurs inscrits au Maroc."
        />

        {/* Barre de recherche */}
        <View className="mb-3">
          <Input
            placeholder="Rechercher par nom, ville, email..."
            value={search}
            onChangeText={setSearch}
            icon={<Ionicons name="search" size={20} color="#94a3b8" />}
          />
        </View>

        {/* Filtres par Rôle */}
        <View className="flex-row gap-2 mb-4 bg-slate-100 p-1 rounded-xl">
          <Pressable
            onPress={() => setRoleFilter('all')}
            className={`flex-1 py-2 rounded-lg items-center ${
              roleFilter === 'all' ? 'bg-white shadow-sm' : ''
            }`}
          >
            <Text
              className={`text-xs font-bold ${
                roleFilter === 'all' ? 'text-indigo-600' : 'text-slate-500'
              }`}
            >
              Tous ({users.length})
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setRoleFilter('client')}
            className={`flex-1 py-2 rounded-lg items-center ${
              roleFilter === 'client' ? 'bg-white shadow-sm' : ''
            }`}
          >
            <Text
              className={`text-xs font-bold ${
                roleFilter === 'client' ? 'text-indigo-600' : 'text-slate-500'
              }`}
            >
              Clients (3)
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setRoleFilter('repairer')}
            className={`flex-1 py-2 rounded-lg items-center ${
              roleFilter === 'repairer' ? 'bg-white shadow-sm' : ''
            }`}
          >
            <Text
              className={`text-xs font-bold ${
                roleFilter === 'repairer' ? 'text-indigo-600' : 'text-slate-500'
              }`}
            >
              Réparateurs (3)
            </Text>
          </Pressable>
        </View>

        {/* Liste des utilisateurs */}
        <View className="gap-3">
          {filteredUsers.map((user) => {
            const isExpanded = selectedUser === user.id;

            return (
              <Card key={user.id} className="border border-slate-200">
                <Pressable
                  onPress={() => setSelectedUser(isExpanded ? null : user.id)}
                  className="active:opacity-80"
                >
                  <View className="flex-row items-start justify-between mb-2">
                    <View className="flex-row items-center gap-3 flex-1 pr-2">
                      <View
                        className={`w-11 h-11 rounded-xl items-center justify-center ${
                          user.role === 'repairer' ? 'bg-amber-100' : 'bg-blue-100'
                        }`}
                      >
                        <Ionicons
                          name={user.role === 'repairer' ? 'construct' : 'person'}
                          size={22}
                          color={user.role === 'repairer' ? '#d97706' : '#2563eb'}
                        />
                      </View>
                      <View className="flex-1">
                        <View className="flex-row items-center gap-1.5">
                          <Text className="text-base font-bold text-slate-900" numberOfLines={1}>
                            {user.name}
                          </Text>
                        </View>
                        <Text className="text-xs text-slate-500">{user.email}</Text>
                      </View>
                    </View>

                    <View className="items-end gap-1">
                      <Badge label={user.status} variant={user.badgeVariant} />
                      <Text className="text-[10px] font-semibold text-slate-400">
                        {user.roleLabel}
                      </Text>
                    </View>
                  </View>

                  <View className="flex-row items-center justify-between pt-2.5 border-t border-slate-100 mt-1">
                    <View className="flex-row items-center gap-1">
                      <Ionicons name="location-outline" size={14} color="#64748b" />
                      <Text className="text-xs text-slate-600 font-medium">{user.city}</Text>
                    </View>
                    <View className="flex-row items-center gap-1">
                      <Text className="text-xs text-indigo-600 font-semibold">
                        {isExpanded ? 'Masquer détails' : 'Détails & Actions'}
                      </Text>
                      <Ionicons
                        name={isExpanded ? 'chevron-up' : 'chevron-down'}
                        size={14}
                        color="#4f46e5"
                      />
                    </View>
                  </View>
                </Pressable>

                {/* Bloc dépliable : Détails & Modération Démo */}
                {isExpanded && (
                  <View className="mt-3 pt-3 border-t border-slate-200/80 bg-slate-50/70 -mx-5 -mb-5 p-4 rounded-b-2xl gap-2.5">
                    <View className="flex-row justify-between">
                      <Text className="text-xs text-slate-400">Téléphone :</Text>
                      <Text className="text-xs font-semibold text-slate-800">{user.phone}</Text>
                    </View>
                    <View className="flex-row justify-between">
                      <Text className="text-xs text-slate-400">Inscrit le :</Text>
                      <Text className="text-xs font-semibold text-slate-800">{user.joinedDate}</Text>
                    </View>
                    <View className="flex-row justify-between">
                      <Text className="text-xs text-slate-400">Historique réparations :</Text>
                      <Text className="text-xs font-bold text-slate-800">{user.completedJobs} intervention(s)</Text>
                    </View>

                    <View className="flex-row gap-2 mt-2 pt-2 border-t border-slate-200">
                      <Button
                        title={user.status === 'Actif' ? 'Suspendre le compte' : 'Réactiver le compte'}
                        variant={user.status === 'Actif' ? 'secondary' : 'primary'}
                        className="flex-1 py-2 text-xs"
                        onPress={() => toggleStatus(user.id)}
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
