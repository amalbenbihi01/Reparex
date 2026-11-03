import { useState } from 'react';
import { View, Text, ScrollView, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Header, Card, Button, Input, Badge } from '@/components/ui';

export default function CreateRequestScreen() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Smartphones et électronique');
  const [city, setCity] = useState('Casablanca');
  const [description, setDescription] = useState('');
  const [urgency, setUrgency] = useState<'normal' | 'urgent'>('normal');

  const handleSubmit = () => {
    // Mode démo : simulation de succès et redirection vers la liste des demandes
    router.replace('/(client)/(tabs)/my-requests');
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView
        contentContainerClassName="p-5 pb-8"
        showsVerticalScrollIndicator={false}
      >
        {/* Retour & Titre */}
        <Pressable
          onPress={() => router.back()}
          className="flex-row items-center mb-3"
        >
          <Ionicons name="arrow-back" size={22} color="#2563eb" />
          <Text className="text-sm font-semibold text-blue-600 ml-1">Fermer</Text>
        </Pressable>

        <Header
          title="Créer une Demande"
          subtitle="Décrivez votre panne pour recevoir des devis d'artisans vérifiés."
        />

        <Card className="gap-4 my-2">
          <Input
            label="Titre de la panne"
            placeholder="Ex : Écran cassé iPhone 13, Fuite d’eau cuisine..."
            value={title}
            onChangeText={setTitle}
            icon={<Ionicons name="construct-outline" size={20} color="#94a3b8" />}
          />

          <Input
            label="Catégorie"
            placeholder="Ex : Smartphones, Électroménager, Plomberie..."
            value={category}
            onChangeText={setCategory}
            icon={<Ionicons name="grid-outline" size={20} color="#94a3b8" />}
          />

          <Input
            label="Ville et Quartier"
            placeholder="Ex : Casablanca (Maârif, Gauthier, Ain Diab...)"
            value={city}
            onChangeText={setCity}
            icon={<Ionicons name="location-outline" size={20} color="#94a3b8" />}
          />

          <Input
            label="Description détaillée"
            placeholder="Expliquez les symptômes de la panne, la marque et le modèle..."
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            className="h-24 pt-2 text-top"
          />

          {/* Niveau d'urgence */}
          <View>
            <Text className="text-sm font-semibold text-slate-700 mb-2">
              Délai souhaité :
            </Text>
            <View className="flex-row gap-2">
              <Pressable
                onPress={() => setUrgency('normal')}
                className={`flex-1 py-2.5 rounded-xl border items-center ${
                  urgency === 'normal'
                    ? 'bg-blue-50 border-blue-600'
                    : 'bg-white border-slate-200'
                }`}
              >
                <Text
                  className={`text-xs font-bold ${
                    urgency === 'normal' ? 'text-blue-600' : 'text-slate-600'
                  }`}
                >
                  Normal (24-48h)
                </Text>
              </Pressable>

              <Pressable
                onPress={() => setUrgency('urgent')}
                className={`flex-1 py-2.5 rounded-xl border items-center ${
                  urgency === 'urgent'
                    ? 'bg-amber-50 border-amber-500'
                    : 'bg-white border-slate-200'
                }`}
              >
                <Text
                  className={`text-xs font-bold ${
                    urgency === 'urgent' ? 'text-amber-600' : 'text-slate-600'
                  }`}
                >
                  Urgent (Aujourd’hui)
                </Text>
              </Pressable>
            </View>
          </View>

          <Button
            title="Publier ma demande (Gratuit)"
            variant="primary"
            onPress={handleSubmit}
            className="mt-3"
            icon={<Ionicons name="paper-plane-outline" size={20} color="#ffffff" />}
          />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}
