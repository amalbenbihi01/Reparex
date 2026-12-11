import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/components/ui';

const heroIllustration = require('../../../assets/images/welcome-hero.jpg');

export default function WelcomeScreen() {
  const router = useRouter();

  const advantages = [
    {
      icon: 'search-outline' as const,
      color: '#2563eb',
      bg: '#eff6ff',
      title: 'Trouvez des réparateurs facilement',
      desc: 'Accédez rapidement aux artisans qualifiés disponibles dans votre ville.',
    },
    {
      icon: 'document-text-outline' as const,
      color: '#1d4ed8',
      bg: '#dbeafe',
      title: 'Recevez plusieurs devis',
      desc: 'Comparez les prix en dirhams et les délais estimés en toute transparence.',
    },
    {
      icon: 'checkmark-circle-outline' as const,
      color: '#d97706',
      bg: '#fef3c7',
      title: 'Choisissez le professionnel qui vous convient',
      desc: 'Consultez l’expérience, les spécialités et les avis avant de décider.',
    },
  ];

  const steps = [
    {
      number: '1',
      bg: '#2563eb',
      title: 'Décrivez votre problème',
      desc: 'Choisissez la catégorie et expliquez la panne en quelques secondes.',
    },
    {
      number: '2',
      bg: '#1d4ed8',
      title: 'Recevez des devis',
      desc: 'Les réparateurs proches vous proposent leurs tarifs et délais.',
    },
    {
      number: '3',
      bg: '#f59e0b',
      title: 'Choisissez votre réparateur',
      desc: 'Sélectionnez le meilleur artisan et suivez votre réparation.',
    },
  ];

  return (
    <SafeAreaView
      edges={['top', 'bottom']}
      style={{ flex: 1, backgroundColor: '#ffffff' }}
    >
      <ScrollView
        contentContainerClassName="pb-10"
        showsVerticalScrollIndicator={false}
      >
        {/* ============================================================ */}
        {/* A. HEADER / NAVIGATION                                       */}
        {/* ============================================================ */}
        <View
          style={{ borderBottomColor: '#e2e8f0', borderBottomWidth: 1 }}
          className="flex-row items-center justify-between px-5 py-3.5 bg-white"
        >
          <View className="flex-row items-center gap-2.5">
            <View
              style={{ backgroundColor: '#2563eb' }}
              className="w-9 h-9 rounded-xl items-center justify-center"
            >
              <Ionicons name="construct" size={18} color="#ffffff" />
            </View>
            <Text className="text-xl font-extrabold text-slate-900 tracking-tight">
              Repare<Text style={{ color: '#f59e0b' }}>X</Text>
            </Text>
          </View>

          <View className="flex-row items-center gap-3">
            <Pressable
              onPress={() => router.push('/practice')}
              className="py-1.5 px-2.5"
            >
              <Text className="text-xs font-semibold text-slate-600">Practice</Text>
            </Pressable>

            <Pressable
              onPress={() => router.push('/(auth)/login')}
              style={{ backgroundColor: '#eff6ff', borderColor: '#bfdbfe', borderWidth: 1 }}
              className="px-3.5 py-2 rounded-xl"
            >
              <Text style={{ color: '#1d4ed8' }} className="text-xs font-bold">
                Se connecter
              </Text>
            </Pressable>
          </View>
        </View>

        {/* ============================================================ */}
        {/* B. HERO SECTION                                              */}
        {/* ============================================================ */}
        <View style={{ backgroundColor: '#eff6ff' }} className="px-5 pt-7 pb-8">
          {/* Slogan mis en valeur */}
          <View
            style={{ backgroundColor: '#ffffff', borderColor: '#fde68a', borderWidth: 1 }}
            className="self-start flex-row items-center px-3.5 py-1.5 rounded-full mb-4"
          >
            <View
              style={{ backgroundColor: '#f59e0b' }}
              className="w-2 h-2 rounded-full mr-2"
            />
            <Text style={{ color: '#1e3a8a' }} className="text-xs font-extrabold tracking-wide">
              Don't replace it. Repair it.
            </Text>
          </View>

          {/* Grand titre */}
          <Text
            style={{ color: '#0f172a' }}
            className="text-3xl font-extrabold leading-9 mb-3"
          >
            Trouvez le bon réparateur, rapidement et en confiance.
          </Text>

          {/* Courte description */}
          <Text
            style={{ color: '#334155' }}
            className="text-base leading-6 mb-5"
          >
            RepareX met en relation particuliers et artisans vérifiés partout au Maroc pour réparer smartphones, ordinateurs, électroménager et installations.
          </Text>

          {/* Bouton principal Commencer */}
          <Button
            title="Commencer"
            variant="primary"
            onPress={() => router.push('/(auth)/role-select')}
            icon={<Ionicons name="arrow-forward" size={20} color="#ffffff" />}
          />

          {/* Illustration Hero moderne */}
          <View
            style={{ borderColor: '#bfdbfe', borderWidth: 1 }}
            className="mt-6 rounded-2xl bg-white overflow-hidden shadow-sm"
          >
            <Image
              source={heroIllustration}
              style={{ width: '100%', height: 195 }}
              resizeMode="cover"
            />
            <View
              style={{ backgroundColor: '#1d4ed8' }}
              className="px-4 py-2.5 flex-row items-center justify-between"
            >
              <Text className="text-xs font-semibold text-white">
                Smartphones • Électroménager • Maison
              </Text>
              <Text style={{ color: '#fde68a' }} className="text-xs font-bold">
                100% Gratuit
              </Text>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* C. SECTION AVANTAGES                                         */}
        {/* ============================================================ */}
        <View className="px-5 py-8 bg-white">
          <Text
            style={{ color: '#2563eb' }}
            className="text-xs font-extrabold uppercase tracking-wider mb-1"
          >
            Avantages
          </Text>
          <Text className="text-2xl font-extrabold text-slate-900 mb-5">
            Pourquoi utiliser RepareX ?
          </Text>

          <View className="gap-3.5">
            {advantages.map((item, idx) => (
              <View
                key={idx}
                style={{ borderColor: '#e2e8f0', borderWidth: 1 }}
                className="bg-slate-50 rounded-2xl p-4 flex-row items-start gap-3.5"
              >
                <View
                  style={{ backgroundColor: item.bg }}
                  className="w-11 h-11 rounded-xl items-center justify-center shrink-0"
                >
                  <Ionicons name={item.icon} size={22} color={item.color} />
                </View>
                <View className="flex-1">
                  <Text className="text-base font-bold text-slate-900 mb-1">
                    {item.title}
                  </Text>
                  <Text className="text-sm text-slate-600 leading-5">
                    {item.desc}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* ============================================================ */}
        {/* D. SECTION FONCTIONNEMENT                                    */}
        {/* ============================================================ */}
        <View style={{ backgroundColor: '#f8fafc' }} className="px-5 py-8">
          <Text
            style={{ color: '#d97706' }}
            className="text-xs font-extrabold uppercase tracking-wider mb-1"
          >
            Simple et rapide
          </Text>
          <Text className="text-2xl font-extrabold text-slate-900 mb-5">
            Comment ça fonctionne ?
          </Text>

          <View className="gap-3.5">
            {steps.map((step) => (
              <View
                key={step.number}
                style={{ borderColor: '#e2e8f0', borderWidth: 1 }}
                className="bg-white rounded-2xl p-4 flex-row items-center gap-4"
              >
                <View
                  style={{ backgroundColor: step.bg }}
                  className="w-10 h-10 rounded-full items-center justify-center shrink-0"
                >
                  <Text className="text-base font-extrabold text-white">
                    {step.number}
                  </Text>
                </View>
                <View className="flex-1">
                  <Text className="text-base font-bold text-slate-900">
                    {step.title}
                  </Text>
                  <Text className="text-sm text-slate-600 leading-5 mt-0.5">
                    {step.desc}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          <View className="mt-6">
            <Button
              title="Démarrer maintenant"
              variant="secondary"
              onPress={() => router.push('/(auth)/role-select')}
              icon={<Ionicons name="rocket-outline" size={18} color="#ffffff" />}
            />
          </View>
        </View>

        {/* ============================================================ */}
        {/* E. FOOTER                                                    */}
        {/* ============================================================ */}
        <View
          style={{ backgroundColor: '#1e293b' }}
          className="px-5 py-7"
        >
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-lg font-extrabold text-white">
              Repare<Text style={{ color: '#f59e0b' }}>X</Text>
            </Text>
            <Text className="text-xs text-slate-300 font-medium">
              Don't replace it. Repair it.
            </Text>
          </View>

          <View className="flex-row items-center gap-4 py-3 border-t border-slate-700">
            <Pressable onPress={() => router.push('/(auth)/role-select')}>
              <Text className="text-xs font-semibold text-slate-200">Commencer</Text>
            </Pressable>
            <Pressable onPress={() => router.push('/(auth)/login')}>
              <Text className="text-xs font-semibold text-slate-200">Se connecter</Text>
            </Pressable>
            <Pressable onPress={() => router.push('/practice')}>
              <Text className="text-xs font-semibold text-amber-400">Page Practice (TP)</Text>
            </Pressable>
          </View>

          <Text className="text-[11px] text-slate-400 mt-2">
            © 2026 RepareX Maroc • Mise en relation clients et réparateurs.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
