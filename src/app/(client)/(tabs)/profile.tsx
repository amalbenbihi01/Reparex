import { useState } from 'react';
import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Header, Card, Badge, Button, Input } from '@/components/ui';

const clientProfilePhoto = require('../../../../assets/images/client-profile-avatar.jpg');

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
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: '#f8fafc' }}>
      <ScrollView
        contentContainerClassName="p-5 pb-12"
        showsVerticalScrollIndicator={false}
      >
        <Header title="Mon Profil" />

        {/* Carte Identité avec photo circulaire */}
        <Card className="mb-4 p-4">
          <View className="flex-row items-center gap-4">
            <View
              style={{
                width: 72,
                height: 72,
                borderRadius: 36,
                borderColor: '#bfdbfe',
                borderWidth: 2,
                overflow: 'hidden',
              }}
              className="shrink-0 bg-blue-50"
            >
              <Image
                source={clientProfilePhoto}
                style={{ width: '100%', height: '100%' }}
                resizeMode="cover"
              />
            </View>

            <View className="flex-1">
              <Text className="text-lg font-extrabold text-slate-900">{name}</Text>
              <Text className="text-xs text-slate-500 mt-0.5">{email}</Text>
              <View className="flex-row items-center gap-2 mt-2">
                <Badge label="Client" variant="primary" />
                <Text className="text-xs text-slate-600 font-medium">{city}</Text>
              </View>
            </View>
          </View>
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
                <Text className="text-sm font-semibold text-slate-800 text-right flex-1 ml-3">
                  {city}
                </Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-xs text-slate-400">Téléphone</Text>
                <Text className="text-sm font-semibold text-slate-800 text-right flex-1 ml-3">
                  {phone}
                </Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-xs text-slate-400">Email</Text>
                <Text className="text-sm font-semibold text-slate-800 text-right flex-1 ml-3">
                  {email}
                </Text>
              </View>
            </View>
          )}
        </Card>

        {/* Changement d'espace */}
        <Card className="border border-slate-200 bg-white mb-4 gap-2.5">
          <Text className="text-sm font-bold text-slate-900">
            Changer d'espace
          </Text>
          <Button
            title="Passer en mode Réparateur Pro"
            variant="secondary"
            onPress={() => router.replace('/(repairer)/(tabs)' as any)}
            icon={<Ionicons name="construct-outline" size={18} color="#ffffff" />}
          />

          <Button
            title="Revenir au choix du rôle"
            variant="outline"
            onPress={() => router.push('/(auth)/role-select')}
            icon={<Ionicons name="apps-outline" size={18} color="#2563eb" />}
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
