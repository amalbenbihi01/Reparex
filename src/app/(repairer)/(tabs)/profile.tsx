import { useState } from 'react';
import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Header, Card, Badge, Button, Input } from '@/components/ui';

const repairerProfilePhoto = require('../../../../assets/images/repairer-avatar.jpg');

export default function RepairerProfileScreen() {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('Youssef El Alami');
  const [city, setCity] = useState('Casablanca (Maârif, Gauthier, Ain Diab)');
  const [phone, setPhone] = useState('06 61 22 33 44');
  const [email, setEmail] = useState('youssef.fix@reparex.ma');
  const [specialties, setSpecialties] = useState('Smartphones, PC Portables & Tablettes');
  const [experience, setExperience] = useState('8 années d’artisanat certifié');

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: '#f8fafc' }}>
      <ScrollView
        contentContainerClassName="p-5 pb-12"
        showsVerticalScrollIndicator={false}
      >
        <Header title="Profil Pro" />

        {/* Carte Identité Artisan avec photo circulaire */}
        <Card className="p-4 mb-4">
          <View className="flex-row items-center gap-4">
            <View
              style={{
                width: 72,
                height: 72,
                borderRadius: 36,
                borderColor: '#fde68a',
                borderWidth: 2,
                overflow: 'hidden',
              }}
              className="shrink-0 bg-amber-50"
            >
              <Image
                source={repairerProfilePhoto}
                style={{ width: '100%', height: '100%' }}
                resizeMode="cover"
              />
            </View>

            <View className="flex-1">
              <View className="flex-row items-center gap-1.5">
                <Text className="text-lg font-extrabold text-slate-900">{name}</Text>
                <Ionicons name="checkmark-circle" size={16} color="#059669" />
              </View>
              <Text className="text-xs text-slate-500 mt-0.5">{email}</Text>
              <View className="flex-row items-center gap-2 mt-2 flex-wrap">
                <Badge label="Artisan Vérifié" variant="success" />
                <Text className="text-xs font-bold text-slate-700">★ 4.9 (128 avis)</Text>
              </View>
            </View>
          </View>
        </Card>

        {/* Détails du profil et modification */}
        <Card className="mb-4 gap-3">
          <View className="flex-row items-center justify-between mb-1">
            <Text className="text-base font-bold text-slate-900">
              Informations d'activité
            </Text>
            <Pressable
              onPress={() => setIsEditing(!isEditing)}
              className="py-1 px-2.5 bg-slate-100 rounded-lg"
            >
              <Text className="text-xs font-bold text-amber-700">
                {isEditing ? 'Enregistrer' : 'Modifier'}
              </Text>
            </Pressable>
          </View>

          {isEditing ? (
            <View className="gap-3">
              <Input label="Nom ou Atelier" value={name} onChangeText={setName} />
              <Input label="Spécialités" value={specialties} onChangeText={setSpecialties} />
              <Input label="Expérience" value={experience} onChangeText={setExperience} />
              <Input label="Zone d'intervention" value={city} onChangeText={setCity} />
              <Input label="Téléphone" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
            </View>
          ) : (
            <View className="gap-2.5 pt-1">
              <View className="flex-row items-start justify-between">
                <Text className="text-xs text-slate-400">Spécialités :</Text>
                <Text className="text-xs font-semibold text-slate-800 text-right flex-1 ml-2">
                  {specialties}
                </Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-xs text-slate-400">Expérience :</Text>
                <Text className="text-xs font-semibold text-slate-800 text-right flex-1 ml-3">
                  {experience}
                </Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-xs text-slate-400">Zone :</Text>
                <Text className="text-xs font-semibold text-slate-800 text-right flex-1 ml-3">
                  {city}
                </Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-xs text-slate-400">Téléphone :</Text>
                <Text className="text-xs font-semibold text-slate-800 text-right flex-1 ml-3">
                  {phone}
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
            title="Passer en mode Client"
            variant="primary"
            onPress={() => router.replace('/(client)/(tabs)' as any)}
            icon={<Ionicons name="person-outline" size={18} color="#ffffff" />}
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
            onPress={() => router.replace('/(auth)/welcome')}
            icon={<Ionicons name="log-out-outline" size={18} color="#2563eb" />}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
