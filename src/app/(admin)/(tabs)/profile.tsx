import { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Header, Card, Badge, Button, Input } from '@/components/ui';

export default function AdminProfileScreen() {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('Karim Idrissi');
  const [roleTitle, setRoleTitle] = useState('Superviseur Général Maroc');
  const [email, setEmail] = useState('admin.karim@reparex.ma');
  const [phone, setPhone] = useState('06 60 12 34 56');

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: '#f8fafc' }}>
      <ScrollView
        contentContainerClassName="p-5 pb-12"
        showsVerticalScrollIndicator={false}
      >
        <Header title="Profil Admin" />

        {/* Fiche Administrateur */}
        <Card className="items-center py-5 mb-4 border border-slate-200">
          <View className="w-16 h-16 rounded-full bg-indigo-100 items-center justify-center mb-2.5">
            <Ionicons name="shield-checkmark" size={32} color="#4f46e5" />
          </View>
          <Text className="text-lg font-extrabold text-slate-900">{name}</Text>
          <Text className="text-xs text-indigo-700 font-semibold mt-0.5">{roleTitle}</Text>
          <Text className="text-xs text-slate-400 mt-0.5">{email}</Text>
          <Badge label="Administrateur" variant="primary" className="mt-2.5" />
        </Card>

        {/* Coordonnées */}
        <Card className="mb-4 gap-3 border border-slate-200">
          <View className="flex-row items-center justify-between mb-1">
            <Text className="text-base font-bold text-slate-900">
              Coordonnées professionnelles
            </Text>
            <Pressable
              onPress={() => setIsEditing(!isEditing)}
              className="py-1 px-2.5 bg-slate-100 rounded-lg"
            >
              <Text className="text-xs font-bold text-indigo-600">
                {isEditing ? 'Enregistrer' : 'Modifier'}
              </Text>
            </Pressable>
          </View>

          {isEditing ? (
            <View className="gap-3">
              <Input label="Nom complet" value={name} onChangeText={setName} />
              <Input label="Titre" value={roleTitle} onChangeText={setRoleTitle} />
              <Input label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
              <Input label="Téléphone" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
            </View>
          ) : (
            <View className="gap-2.5 pt-1">
              <View className="flex-row items-center justify-between">
                <Text className="text-xs text-slate-400">Rôle :</Text>
                <Text className="text-xs font-semibold text-slate-800">{roleTitle}</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-xs text-slate-400">Email :</Text>
                <Text className="text-xs font-semibold text-slate-800">{email}</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-xs text-slate-400">Téléphone :</Text>
                <Text className="text-xs font-semibold text-slate-800">{phone}</Text>
              </View>
            </View>
          )}
        </Card>

        {/* Raccourcis Navigation Transversale Démo */}
        <Card className="border border-slate-200 bg-white mb-4 gap-2.5">
          <Text className="text-sm font-bold text-slate-900 mb-1">
            Basculement de mode Démo
          </Text>

          <Button
            title="Tester l'espace Client"
            variant="outline"
            onPress={() => router.replace('/(client)/(tabs)' as any)}
            icon={<Ionicons name="person-outline" size={18} color="#2563eb" />}
          />

          <Button
            title="Tester l'espace Réparateur"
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

        {/* Déconnexion */}
        <View className="mt-2">
          <Button
            title="Se déconnecter (Retour Accueil)"
            variant="outline"
            onPress={() => router.replace('/(auth)/welcome')}
            icon={<Ionicons name="log-out-outline" size={18} color="#2563eb" />}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
