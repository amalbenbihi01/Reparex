import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Card, Header, Badge, Button } from '@/components/ui';

export default function RepairerRequestDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  // Données fictives pour la demande sélectionnée
  const request = {
    id: id || '201',
    clientName: 'Amine Kaddouri',
    phone: '06 63 XX XX XX (Visible après acceptation)',
    title: 'Écran iPhone 14 Pro Max fissuré',
    category: 'Smartphones et électronique',
    city: 'Casablanca (Quartier Gauthier, à 2.5 km de vous)',
    date: 'Publié aujourd’hui à 11:20',
    urgency: 'Urgent (Souhaité sous 24h)',
    description:
      'L’appareil est tombé sur le sol. Le verre extérieur est fissuré sur tout le côté droit. L’écran tactile répond encore mais l’affichage clignote de temps en temps. Recherche artisan pour changement d’écran complet avec pièce de bonne qualité.',
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f8fafc' }}>
      <ScrollView
        contentContainerClassName="p-5 pb-12"
        showsVerticalScrollIndicator={false}
      >
        <Pressable
          onPress={() => router.back()}
          className="flex-row items-center mb-3"
        >
          <Ionicons name="arrow-back" size={22} color="#d97706" />
          <Text className="text-sm font-semibold text-amber-700 ml-1">Retour</Text>
        </Pressable>

        <View className="flex-row items-start justify-between mb-3">
          <View className="flex-1 pr-2">
            <Text className="text-xl font-extrabold text-slate-900">
              {request.title}
            </Text>
            <Text className="text-xs text-slate-500 mt-1">
              Réf : #{request.id} • {request.date}
            </Text>
          </View>
          <Badge label="Nouveau" variant="secondary" />
        </View>

        {/* Détails du Client & Localisation */}
        <Card className="gap-3 mb-4">
          <Text className="text-sm font-bold text-slate-900">
            Informations Client
          </Text>

          <View className="flex-row items-center gap-3">
            <View className="w-10 h-10 rounded-full bg-slate-100 items-center justify-center shrink-0">
              <Ionicons name="person" size={20} color="#64748b" />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-bold text-slate-800">
                {request.clientName}
              </Text>
              <Text className="text-xs text-slate-500">{request.phone}</Text>
            </View>
          </View>

          <View className="pt-2 border-t border-slate-100">
            <View className="flex-row items-center gap-1.5">
              <Ionicons name="location" size={16} color="#d97706" />
              <Text className="text-xs font-semibold text-slate-700 flex-1">
                {request.city}
              </Text>
            </View>
          </View>
        </Card>

        {/* Description de la panne */}
        <Card className="gap-2.5 mb-5">
          <Text className="text-sm font-bold text-slate-900">
            Description de la panne
          </Text>
          <Text className="text-sm text-slate-600 leading-5">
            {request.description}
          </Text>

          <View className="flex-row justify-between pt-3 border-t border-slate-100 mt-2">
            <View className="flex-1 pr-2">
              <Text className="text-[11px] text-slate-400">Catégorie</Text>
              <Text className="text-xs font-semibold text-slate-800">
                {request.category}
              </Text>
            </View>
            <View className="flex-1 pl-2">
              <Text className="text-[11px] text-slate-400">Urgence</Text>
              <Text className="text-xs font-semibold text-amber-600">
                {request.urgency}
              </Text>
            </View>
          </View>
        </Card>

        {/* Bouton d'action Devis */}
        <Button
          title="Proposer un devis chiffré"
          variant="secondary"
          onPress={() =>
            router.push({
              pathname: '/(repairer)/quote/[id]',
              params: { id: request.id },
            })
          }
          icon={<Ionicons name="document-text-outline" size={20} color="#ffffff" />}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
