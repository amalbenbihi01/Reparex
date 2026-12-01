import { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Button, Input, Header, Card } from '@/components/ui';

export default function RegisterScreen() {
  const router = useRouter();
  const [role, setRole] = useState<'client' | 'repairer'>('client');
  const [fullName, setFullName] = useState('');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    // Mode démo : validation visuelle et redirection vers l'espace approprié
    if (role === 'client') {
      router.replace('/(client)/(tabs)' as any);
    } else {
      router.replace('/(repairer)/(tabs)' as any);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView
        contentContainerClassName="p-6 justify-between flex-grow"
        showsVerticalScrollIndicator={false}
      >
        {/* Navigation retour & En-tête */}
        <View>
          <Pressable
            onPress={() => router.back()}
            className="flex-row items-center mb-4"
          >
            <Ionicons name="arrow-back" size={22} color="#2563eb" />
            <Text className="text-sm font-semibold text-blue-600 ml-1">Retour</Text>
          </Pressable>

          <Header
            title="Créer un compte"
            subtitle="Rejoignez RepareX et profitez d'un réseau fiable de réparation au Maroc."
          />
        </View>

        {/* Formulaire dans une carte */}
        <Card className="my-4 gap-4">
          {/* Choix du rôle */}
          <View>
            <Text className="text-sm font-semibold text-slate-700 mb-2">
              Je souhaite m'inscrire comme :
            </Text>
            <View className="flex-row gap-2 bg-slate-100 p-1 rounded-xl">
              <Pressable
                onPress={() => setRole('client')}
                className={`flex-1 py-2.5 rounded-lg items-center ${
                  role === 'client' ? 'bg-white shadow-sm' : ''
                }`}
              >
                <Text
                  className={`text-sm font-bold ${
                    role === 'client' ? 'text-blue-600' : 'text-slate-500'
                  }`}
                >
                  Client
                </Text>
              </Pressable>

              <Pressable
                onPress={() => setRole('repairer')}
                className={`flex-1 py-2.5 rounded-lg items-center ${
                  role === 'repairer' ? 'bg-white shadow-sm' : ''
                }`}
              >
                <Text
                  className={`text-sm font-bold ${
                    role === 'repairer' ? 'text-amber-600' : 'text-slate-500'
                  }`}
                >
                  Réparateur Pro
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Champs de saisie */}
          <Input
            label="Nom complet"
            placeholder="Ex : Ahmed Bennani"
            value={fullName}
            onChangeText={setFullName}
            icon={<Ionicons name="person-outline" size={20} color="#94a3b8" />}
          />

          <Input
            label="Ville au Maroc"
            placeholder="Ex : Casablanca, Marrakech, Rabat, Tanger..."
            value={city}
            onChangeText={setCity}
            icon={<Ionicons name="location-outline" size={20} color="#94a3b8" />}
          />

          <Input
            label="Numéro de téléphone"
            placeholder="Ex : 06 12 34 56 78"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            icon={<Ionicons name="call-outline" size={20} color="#94a3b8" />}
          />

          <Input
            label="Mot de passe"
            placeholder="Minimum 6 caractères"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            icon={<Ionicons name="lock-closed-outline" size={20} color="#94a3b8" />}
          />

          {/* Bouton d'inscription */}
          <Button
            title={role === 'client' ? "Créer mon compte Client" : "Créer mon compte Réparateur"}
            variant={role === 'client' ? 'primary' : 'secondary'}
            onPress={handleRegister}
            className="mt-2"
          />
        </Card>

        {/* Pied de page avec lien vers connexion */}
        <View className="items-center mt-2 mb-4">
          <Pressable
            onPress={() => router.push('/(auth)/login')}
            className="py-2"
          >
            <Text className="text-sm text-slate-600">
              Déjà inscrit ?{' '}
              <Text className="text-blue-600 font-bold">Se connecter</Text>
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
