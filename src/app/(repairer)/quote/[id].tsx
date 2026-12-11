import { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Header, Card, Button, Input, Badge } from '@/components/ui';

export default function RepairerQuoteScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const [price, setPrice] = useState('450');
  const [delay, setDelay] = useState('2 heures');
  const [message, setMessage] = useState(
    'Bonjour, je dispose de la pièce neuve originale en stock dans mon atelier à Casablanca. Garantie 3 mois pièces et main-d’œuvre incluse.'
  );

  const handleSubmit = () => {
    // Mode démo : confirmation et retour aux demandes
    router.replace('/(repairer)/(tabs)/requests');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f8fafc' }}>
      <ScrollView
        contentContainerClassName="p-5 pb-12"
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Pressable
          onPress={() => router.back()}
          className="flex-row items-center pt-1 mb-3"
        >
          <Ionicons name="arrow-back" size={22} color="#d97706" />
          <Text className="text-sm font-semibold text-amber-700 ml-1">Annuler</Text>
        </Pressable>

        <Header
          title="Établir un Devis"
          subtitle={`Formulez votre proposition pour la demande #${id || '201'}.`}
        />

        <Card className="gap-4 my-2">
          {/* Prix proposé */}
          <Input
            label="Tarif proposé (en Dirhams marocains - DH)"
            placeholder="Ex : 450"
            value={price}
            onChangeText={setPrice}
            keyboardType="numeric"
            icon={<Text className="font-extrabold text-amber-600 text-xs">DH</Text>}
          />

          {/* Délai estimé */}
          <Input
            label="Délai estimé d'intervention"
            placeholder="Ex : 1h, Dans la journée, 24h..."
            value={delay}
            onChangeText={setDelay}
            icon={<Ionicons name="time-outline" size={20} color="#94a3b8" />}
          />

          {/* Message personnalisé */}
          <Input
            label="Message d'accompagnement au client"
            placeholder="Précisez la qualité de la pièce, la garantie offerte, vos disponibilités..."
            value={message}
            onChangeText={setMessage}
            multiline
            numberOfLines={4}
            className="h-28 pt-2 text-top"
          />

          {/* Récapitulatif confiance */}
          <View className="bg-amber-50 p-3 rounded-xl border border-amber-200/80">
            <View className="flex-row items-center gap-2 mb-1">
              <Ionicons name="shield-checkmark" size={16} color="#d97706" />
              <Text className="text-xs font-bold text-amber-900">
                Engagement Artisan RepareX
              </Text>
            </View>
            <Text className="text-[11px] text-amber-800 leading-4">
              En soumettant ce devis, vous vous engagez à respecter le tarif annoncé et les standards de qualité de la plateforme.
            </Text>
          </View>

          <Button
            title="Envoyer le devis au client"
            variant="secondary"
            onPress={handleSubmit}
            className="mt-2"
            icon={<Ionicons name="paper-plane-outline" size={20} color="#ffffff" />}
          />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}
