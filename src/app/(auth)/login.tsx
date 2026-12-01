import { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Button, Input, Header, Card } from '@/components/ui';

export default function LoginScreen() {
  const router = useRouter();
  const [role, setRole] = useState<'client' | 'repairer'>('client');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // Mode démo : redirection directe selon le rôle choisi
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
            title="Connexion"
            subtitle="Accédez à votre compte RepareX pour suivre vos réparations ou vos interventions."
          />
        </View>

        {/* Formulaire dans une carte */}
        <Card className="my-auto gap-4">
          {/* Sélecteur de rôle */}
          <View>
            <Text className="text-sm font-semibold text-slate-700 mb-2">
              Se connecter en tant que :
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
                  Réparateur
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Champs de saisie */}
          <Input
            label="Email ou Téléphone"
            placeholder="Ex : contact@reparex.ma ou 06XXXXXXXX"
            value={identifier}
            onChangeText={setIdentifier}
            icon={<Ionicons name="mail-outline" size={20} color="#94a3b8" />}
          />

          <Input
            label="Mot de passe"
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            icon={<Ionicons name="lock-closed-outline" size={20} color="#94a3b8" />}
          />

          {/* Bouton de connexion */}
          <Button
            title={role === 'client' ? "Se connecter (Espace Client)" : "Se connecter (Espace Réparateur)"}
            variant={role === 'client' ? 'primary' : 'secondary'}
            onPress={handleLogin}
            className="mt-2"
          />
        </Card>

        {/* Pied de page avec lien vers inscription */}
        <View className="items-center mt-6">
          <Pressable
            onPress={() => router.push('/(auth)/register')}
            className="py-2"
          >
            <Text className="text-sm text-slate-600">
              Pas encore de compte ?{' '}
              <Text className="text-blue-600 font-bold">Créer un compte</Text>
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
