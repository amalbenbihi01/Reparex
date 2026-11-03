import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Badge, Button, Card, Header, Input } from '@/components/ui';

export default function DemoScreen() {
  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView
        contentContainerClassName="p-5 pb-10"
        showsVerticalScrollIndicator={false}
      >
        {/* 1. En-tête RepareX & Logo */}
        <View className="items-center my-4">
          <View className="w-16 h-16 rounded-2xl bg-blue-600 items-center justify-center shadow-md shadow-blue-500/30 mb-3">
            <Ionicons name="construct" size={32} color="#ffffff" />
          </View>

          <Text className="text-3xl font-extrabold text-blue-600 tracking-tight">
            Repare<Text className="text-amber-500">X</Text>
          </Text>

          <Text className="text-base font-medium text-slate-500 mt-1 text-center">
            Don't replace it. Repair it.
          </Text>

          <Badge
            label="Service disponible au Maroc 🇲🇦"
            variant="secondary"
            className="mt-3"
          />
        </View>

        {/* 2. Champ de saisie (Démonstration visuelle) */}
        <View className="my-3">
          <Input
            label="Rechercher un service"
            placeholder="Ex : Réparation iPhone, Machine à laver, Climatiseur..."
            icon={<Ionicons name="search" size={20} color="#94a3b8" />}
          />
        </View>

        {/* 3. Carte de démonstration */}
        <View className="my-3">
          <Header
            title="Aperçu des Services"
            subtitle="Composant Card avec badges, icônes et informations"
          />

          <Card>
            <View className="flex-row items-center justify-between mb-3">
              <View className="flex-row items-center gap-2">
                <View className="w-10 h-10 rounded-xl bg-blue-100 items-center justify-center">
                  <Ionicons name="hardware-chip-outline" size={22} color="#2563eb" />
                </View>
                <View>
                  <Text className="text-base font-bold text-slate-900">
                    Smartphones & Tablettes
                  </Text>
                  <Text className="text-xs text-slate-400">
                    Écran, batterie, connecteur
                  </Text>
                </View>
              </View>
              <Badge label="Certifié" variant="success" />
            </View>

            <Text className="text-sm text-slate-600 leading-5 mb-4">
              Mise en relation avec un artisan réparateur vérifié près de chez vous.
              Diagnostic rapide et pièces garanties.
            </Text>

            <View className="flex-row items-center justify-between pt-3 border-t border-slate-100">
              <View className="flex-row items-center gap-1">
                <Ionicons name="location-outline" size={16} color="#64748b" />
                <Text className="text-xs text-slate-600 font-medium">Casablanca, Rabat...</Text>
              </View>
              <View className="flex-row items-center gap-1">
                <Ionicons name="star" size={16} color="#f59e0b" />
                <Text className="text-xs font-bold text-slate-800">4.9 (120 avis)</Text>
              </View>
            </View>
          </Card>
        </View>

        {/* 4. Boutons d'action (Démonstration des styles) */}
        <View className="my-3 gap-3">
          <Header
            title="Actions Rapides"
            subtitle="Boutons principal, secondaire et outline"
          />

          <Button
            title="Trouver un réparateur"
            variant="primary"
            icon={<Ionicons name="search-outline" size={20} color="#ffffff" />}
          />

          <Button
            title="Devenir réparateur certifié"
            variant="secondary"
            icon={<Ionicons name="shield-checkmark-outline" size={20} color="#ffffff" />}
          />

          <Button
            title="En savoir plus sur RepareX"
            variant="outline"
          />
        </View>

        {/* 5. Note de bas de page */}
        <View className="items-center mt-6">
          <Text className="text-xs text-slate-400 text-center">
            Phase 2 — UI/UX Design System • RepareX v1.0.0
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
