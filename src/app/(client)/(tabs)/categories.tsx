import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Header, Card } from '@/components/ui';

export default function CategoriesScreen() {
  const router = useRouter();

  // Liste exhaustive des 9 catégories demandées
  const categories = [
    {
      id: 'smartphones',
      name: 'Smartphones et électronique',
      desc: 'Écrans, batteries, caméras, connecteurs',
      icon: 'phone-portrait-outline',
      color: '#2563eb',
    },
    {
      id: 'informatique',
      name: 'Informatique',
      desc: 'PC portables, ordinateurs fixes, imprimantes',
      icon: 'laptop-outline',
      color: '#0284c7',
    },
    {
      id: 'electromenager',
      name: 'Électroménager',
      desc: 'Machines à laver, réfrigérateurs, fours',
      icon: 'tv-outline',
      color: '#059669',
    },
    {
      id: 'plomberie',
      name: 'Plomberie',
      desc: 'Fuites d’eau, chauffe-eau, canalisations',
      icon: 'water-outline',
      color: '#0891b2',
    },
    {
      id: 'electricite',
      name: 'Électricité',
      desc: 'Tableaux électriques, prises, éclairage',
      icon: 'flash-outline',
      color: '#d97706',
    },
    {
      id: 'climatisation',
      name: 'Climatisation',
      desc: 'Installation, entretien, recharge de gaz',
      icon: 'snow-outline',
      color: '#2563eb',
    },
    {
      id: 'menuiserie',
      name: 'Menuiserie',
      desc: 'Portes, serrures, meubles, fenêtres',
      icon: 'hammer-outline',
      color: '#b45309',
    },
    {
      id: 'mecanique',
      name: 'Mécanique',
      desc: 'Entretien auto, motos, diagnostic rapide',
      icon: 'car-outline',
      color: '#475569',
    },
    {
      id: 'autres',
      name: 'Autres réparations',
      desc: 'Serrurerie, peinture, petits travaux divers',
      icon: 'build-outline',
      color: '#64748b',
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView
        contentContainerClassName="p-5 pb-8"
        showsVerticalScrollIndicator={false}
      >
        <Header
          title="Toutes les Catégories"
          subtitle="Choisissez le domaine de réparation pour trouver des spécialistes au Maroc."
        />

        <View className="gap-3 mt-2">
          {categories.map((cat) => (
            <Pressable
              key={cat.id}
              onPress={() => router.push('/(client)/repairers')}
            >
              <Card className="flex-row items-center justify-between p-4 active:bg-slate-50">
                <View className="flex-row items-center gap-3.5 flex-1 pr-2">
                  <View
                    className="w-12 h-12 rounded-xl items-center justify-center bg-slate-100"
                  >
                    <Ionicons name={cat.icon as any} size={24} color={cat.color} />
                  </View>
                  <View className="flex-1">
                    <Text className="text-base font-bold text-slate-900">
                      {cat.name}
                    </Text>
                    <Text className="text-xs text-slate-500 mt-0.5" numberOfLines={1}>
                      {cat.desc}
                    </Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={18} color="#cbd5e1" />
              </Card>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
