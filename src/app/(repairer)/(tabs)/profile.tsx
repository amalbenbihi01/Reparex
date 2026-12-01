import { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Header, Card, Badge, Button, Input } from '@/components/ui';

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
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView
        contentContainerClassName="p-5 pb-8"
        showsVerticalScrollIndicator={false}
      >
        <Header
          title="Mon Profil Professionnel"
          subtitle="Gérez votre visibilité et vos informations d'artisan réparateur."
        />

        {/* Carte Identité Artisan */}
        <Card className="items-center py-6 mb-4">
          <View className="w-20 h-20 rounded-2xl bg-amber-100 items-center justify-center mb-3">
            <Ionicons name="construct" size={40} color="#d97706" />
          </View>
          <View className="flex-row items-center gap-1.5">
            <Text className="text-xl font-extrabold text-slate-900">{name}</Text>
            <Ionicons name="checkmark-circle" size={18} color="#059669" />
          </View>
          <Text className="text-xs text-slate-500 mt-0.5">{email}</Text>

          <View className="flex-row gap-2 mt-3">
            <Badge label="Artisan Vérifié 🇲🇦" variant="success" />
            <Badge label="Pro RepareX" variant="secondary" />
          </View>
        </Card>

        {/* Évaluations et Performances */}
        <View className="flex-row gap-2.5 mb-4">
          <View className="flex-1 bg-white p-3 rounded-xl border border-slate-200/80 items-center">
            <View className="flex-row items-center gap-1">
              <Ionicons name="star" size={16} color="#f59e0b" />
              <Text className="text-sm font-bold text-slate-900">4.9</Text>
            </View>
            <Text className="text-[11px] text-slate-400 mt-0.5">128 avis clients</Text>
          </View>

          <View className="flex-1 bg-white p-3 rounded-xl border border-slate-200/80 items-center">
            <Ionicons name="ribbon-outline" size={18} color="#2563eb" />
            <Text className="text-xs font-bold text-slate-900 mt-0.5">98%</Text>
            <Text className="text-[11px] text-slate-400">Succès</Text>
          </View>

          <View className="flex-1 bg-white p-3 rounded-xl border border-slate-200/80 items-center">
            <Ionicons name="time-outline" size={18} color="#059669" />
            <Text className="text-xs font-bold text-slate-900 mt-0.5">&lt; 20 min</Text>
            <Text className="text-[11px] text-slate-400">Réponse</Text>
          </View>
        </View>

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
                <Text className="text-xs font-semibold text-slate-800">{experience}</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-xs text-slate-400">Zone :</Text>
                <Text className="text-xs font-semibold text-slate-800">{city}</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-xs text-slate-400">Téléphone :</Text>
                <Text className="text-xs font-semibold text-slate-800">{phone}</Text>
              </View>
            </View>
          )}
        </Card>

        {/* Basculement vers Espace Client */}
        <Card className="border border-blue-200 bg-blue-50/40 mb-4">
          <View className="flex-row items-center gap-2.5 mb-2">
            <Ionicons name="swap-horizontal" size={20} color="#2563eb" />
            <Text className="text-sm font-bold text-blue-900">
              Besoin d'une réparation personnelle ?
            </Text>
          </View>
          <Text className="text-xs text-blue-800 leading-4 mb-3">
            Basculez sur l'espace Client pour publier vos propres demandes d'assistance.
          </Text>
          <Button
            title="Passer en mode Client"
            variant="primary"
            onPress={() => router.replace('/(client)/(tabs)' as any)}
            icon={<Ionicons name="person-outline" size={18} color="#ffffff" />}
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
