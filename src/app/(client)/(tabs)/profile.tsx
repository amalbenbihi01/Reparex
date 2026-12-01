import { useState } from 'react';
import { View, Text, ScrollView, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Header, Card, Badge, Button, Input } from '@/components/ui';

export default function ClientProfileScreen() {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('Salma Bennani');
  const [city, setCity] = useState('Casablanca (Anfa)');
  const [phone, setPhone] = useState('06 61 98 76 54');
  const [email, setEmail] = useState('salma.bennani@email.ma');

  const handleSave = () => {
    setIsEditing(false);
  };

  const handleLogout = () => {
    router.replace('/(auth)/welcome');
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView
        contentContainerClassName="p-5 pb-8"
        showsVerticalScrollIndicator={false}
      >
        <Header
          title="Mon Profil Client"
          subtitle="Gérez vos coordonnées et vos préférences de contact."
        />

        {/* Carte Identité */}
        <Card className="items-center mb-4 py-6">
          <View className="w-20 h-20 rounded-full bg-blue-100 items-center justify-center mb-3">
            <Ionicons name="person" size={40} color="#2563eb" />
          </View>
          <Text className="text-xl font-extrabold text-slate-900">{name}</Text>
          <Text className="text-xs text-slate-500 mt-0.5">{email}</Text>
          <Badge label="Client Particulier" variant="primary" className="mt-2" />
        </Card>

        {/* Détails du compte / Modification en mode démo */}
        <Card className="mb-4 gap-3">
          <View className="flex-row items-center justify-between mb-1">
            <Text className="text-base font-bold text-slate-900">
              Coordonnées
            </Text>
            <Pressable
              onPress={() => (isEditing ? handleSave() : setIsEditing(true))}
              className="py-1 px-2.5 bg-slate-100 rounded-lg"
            >
              <Text className="text-xs font-bold text-blue-600">
                {isEditing ? 'Enregistrer' : 'Modifier'}
              </Text>
            </Pressable>
          </View>

          {isEditing ? (
            <View className="gap-3">
              <Input label="Nom complet" value={name} onChangeText={setName} />
              <Input label="Ville" value={city} onChangeText={setCity} />
              <Input label="Téléphone" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
              <Input label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
            </View>
          ) : (
            <View className="gap-2.5 pt-1">
              <View className="flex-row items-center justify-between">
                <Text className="text-xs text-slate-400">Ville</Text>
                <Text className="text-sm font-semibold text-slate-800">{city}</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-xs text-slate-400">Téléphone</Text>
                <Text className="text-sm font-semibold text-slate-800">{phone}</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-xs text-slate-400">Email</Text>
                <Text className="text-sm font-semibold text-slate-800">{email}</Text>
              </View>
            </View>
          )}
        </Card>

        {/* Raccourci Démo : Basculer vers l'Espace Réparateur */}
        <Card className="border border-amber-300 bg-amber-50/40 mb-4">
          <View className="flex-row items-center gap-2.5 mb-2">
            <Ionicons name="swap-horizontal" size={20} color="#d97706" />
            <Text className="text-sm font-bold text-amber-900">
              Mode Démo RepareX
            </Text>
          </View>
          <Text className="text-xs text-amber-800 leading-4 mb-3">
            Vous souhaitez tester l'application du point de vue d'un artisan réparateur ?
          </Text>
          <Button
            title="Passer en mode Réparateur Pro"
            variant="secondary"
            onPress={() => router.replace('/(repairer)/(tabs)' as any)}
            icon={<Ionicons name="construct-outline" size={18} color="#ffffff" />}
          />
        </Card>

        {/* Bouton de déconnexion */}
        <View className="mt-2">
          <Button
            title="Se déconnecter"
            variant="outline"
            onPress={handleLogout}
            icon={<Ionicons name="log-out-outline" size={18} color="#2563eb" />}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
