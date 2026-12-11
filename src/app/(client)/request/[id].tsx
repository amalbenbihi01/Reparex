import { View, Text, ScrollView, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Card, Header, Badge, Button } from '@/components/ui';

export default function RequestDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  // Données de démonstration pour la demande
  const request = {
    id: id || '101',
    title: 'Écran iPhone 13 fissuré',
    category: 'Smartphones et électronique',
    city: 'Casablanca (Maârif)',
    date: 'Hier à 14:30',
    urgency: 'Normal (24-48h)',
    status: 'Devis reçus',
    description:
      'L’écran est fissuré suite à une chute. Le tactile fonctionne encore partiellement mais l’affichage présente des bandes noires en haut.',
  };

  // Liste de devis fictifs reçus
  const quotes = [
    {
      id: 'q1',
      repairerName: 'Youssef El Alami',
      rating: 4.9,
      price: '450 MAD',
      delay: 'Réparation en 1h',
      comment: 'Écran d’origine OLED disponible en stock. Garantie 3 mois incluse.',
    },
    {
      id: 'q2',
      repairerName: 'Atelier Phone Express',
      rating: 4.7,
      price: '400 MAD',
      delay: 'Dans la journée',
      comment: 'Pièce compatible haute qualité avec test complet de l’appareil.',
    },
  ];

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
          <Ionicons name="arrow-back" size={22} color="#2563eb" />
          <Text className="text-sm font-semibold text-blue-600 ml-1">Retour</Text>
        </Pressable>

        <View className="flex-row items-start justify-between mb-3">
          <View className="flex-1 pr-2">
            <Text className="text-xl font-extrabold text-slate-900">
              {request.title}
            </Text>
            <Text className="text-xs text-slate-500 mt-1">
              Demande N° {request.id} • {request.date}
            </Text>
          </View>
          <Badge label={request.status} variant="secondary" />
        </View>

        {/* Détails de la panne */}
        <Card className="gap-2.5 mb-5">
          <Text className="text-sm font-bold text-slate-900">
            Description de la panne
          </Text>
          <Text className="text-sm text-slate-600 leading-5">
            {request.description}
          </Text>

          <View className="flex-row justify-between pt-3 border-t border-slate-100 mt-2">
            <View>
              <Text className="text-[11px] text-slate-400">Catégorie</Text>
              <Text className="text-xs font-semibold text-slate-800">
                {request.category}
              </Text>
            </View>
            <View>
              <Text className="text-[11px] text-slate-400">Ville</Text>
              <Text className="text-xs font-semibold text-slate-800">
                {request.city}
              </Text>
            </View>
            <View>
              <Text className="text-[11px] text-slate-400">Délai</Text>
              <Text className="text-xs font-semibold text-slate-800">
                {request.urgency}
              </Text>
            </View>
          </View>
        </Card>

        {/* Section Devis Reçus */}
        <Header
          title="Devis reçus des artisans"
          subtitle="Comparez les offres et acceptez le réparateur de votre choix."
        />

        <View className="gap-3">
          {quotes.map((quote) => (
            <Card key={quote.id} className="border border-blue-200">
              <View className="flex-row items-center justify-between mb-2">
                <View>
                  <Text className="text-base font-bold text-slate-900">
                    {quote.repairerName}
                  </Text>
                  <View className="flex-row items-center gap-1 mt-0.5">
                    <Ionicons name="star" size={14} color="#f59e0b" />
                    <Text className="text-xs text-slate-600 font-semibold">
                      {quote.rating}
                    </Text>
                  </View>
                </View>

                <View className="items-end">
                  <Text className="text-lg font-extrabold text-blue-600">
                    {quote.price}
                  </Text>
                  <Text className="text-[11px] text-slate-500">{quote.delay}</Text>
                </View>
              </View>

              <Text className="text-xs text-slate-600 leading-4 mb-3 italic">
                "{quote.comment}"
              </Text>

              <Button
                title="Accepter ce devis"
                variant="primary"
                onPress={() => router.replace('/(client)/(tabs)/my-requests')}
              />
            </Card>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
