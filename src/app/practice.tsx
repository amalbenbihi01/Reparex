import { useState } from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function PracticeScreen() {
  const router = useRouter();

  // ==========================================================
  // Exercice 1 : Variable d'état pour le compteur
  // ==========================================================
  const [count, setCount] = useState(0);

  function ajouterUn() {
    setCount(count + 1);
  }

  function retirerUn() {
    setCount(count - 1);
  }

  function reinitialiserCompteur() {
    setCount(0);
  }

  // ==========================================================
  // Exercice 2 : Variable d'état pour deux boutons dépendants
  // ==========================================================
  const [isActive, setIsActive] = useState(false);
  const [actionMessage, setActionMessage] = useState('En attente...');

  function activerOuDesactiver() {
    setIsActive(!isActive);
    setActionMessage('En attente...');
  }

  function executerAction() {
    setActionMessage('Action exécutée avec succès !');
  }

  // ==========================================================
  // Exercice 3 : Variable d'état pour le choix d'une catégorie
  // ==========================================================
  const [selectedCategory, setSelectedCategory] = useState('');

  function choisirCategorie(categorie: string) {
    setSelectedCategory(categorie);
  }

  // ==========================================================
  // Exercice 4 : Variables pour la quantité et le prix total
  // ==========================================================
  const [quantity, setQuantity] = useState(1);
  const unitPrice = 100;

  // Calcul automatique du prix total à chaque changement de quantité
  const totalPrice = quantity * unitPrice;

  function ajouterQuantite() {
    setQuantity(quantity + 1);
  }

  function retirerQuantite() {
    // On évite d'avoir une quantité négative
    if (quantity > 0) {
      setQuantity(quantity - 1);
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-slate-100">
      <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
        {/* Bouton simple pour revenir en arrière */}
        <Pressable
          onPress={() => router.back()}
          className="self-start bg-white px-4 py-2 rounded-lg border border-slate-300 mb-4"
        >
          <Text className="text-blue-600 font-semibold">← Retour</Text>
        </Pressable>

        {/* Titre de la page */}
        <Text className="text-2xl font-bold text-slate-900 mb-1">
          Page Practice
        </Text>
        <Text className="text-sm text-slate-600 mb-5">
          Exercices simples avec useState, variables et boutons React Native.
        </Text>

        {/* ====================================================== */}
        {/* EXERCICE 1 : COMPTEUR                                  */}
        {/* ====================================================== */}
        <View className="bg-white p-4 rounded-xl border border-slate-200 mb-4">
          <Text className="text-lg font-bold text-slate-800 mb-2">
            Exercice 1 : Compteur
          </Text>

          <Text className="text-base text-slate-700 mb-3">
            Valeur du compteur : <Text className="font-bold text-blue-600">{count}</Text>
          </Text>

          <View className="flex-row gap-2 flex-wrap">
            <Pressable
              onPress={ajouterUn}
              className="bg-blue-600 px-4 py-2.5 rounded-lg"
            >
              <Text className="text-white font-semibold">Ajouter (+1)</Text>
            </Pressable>

            <Pressable
              onPress={retirerUn}
              className="bg-amber-500 px-4 py-2.5 rounded-lg"
            >
              <Text className="text-white font-semibold">Retirer (-1)</Text>
            </Pressable>

            <Pressable
              onPress={reinitialiserCompteur}
              className="bg-slate-600 px-4 py-2.5 rounded-lg"
            >
              <Text className="text-white font-semibold">Réinitialiser</Text>
            </Pressable>
          </View>
        </View>

        {/* ====================================================== */}
        {/* EXERCICE 2 : DEUX BOUTONS DÉPENDANTS                   */}
        {/* ====================================================== */}
        <View className="bg-white p-4 rounded-xl border border-slate-200 mb-4">
          <Text className="text-lg font-bold text-slate-800 mb-2">
            Exercice 2 : Deux boutons dépendants
          </Text>

          <Text className="text-base text-slate-700 mb-1">
            Statut :{' '}
            <Text className={isActive ? 'font-bold text-green-600' : 'font-bold text-red-600'}>
              {isActive ? 'Activé' : 'Désactivé'}
            </Text>
          </Text>

          <Text className="text-sm text-slate-500 mb-3">
            Résultat : {actionMessage}
          </Text>

          <View className="flex-row gap-2 flex-wrap">
            <Pressable
              onPress={activerOuDesactiver}
              className="bg-blue-600 px-4 py-2.5 rounded-lg"
            >
              <Text className="text-white font-semibold">Activer / Désactiver</Text>
            </Pressable>

            <Pressable
              onPress={executerAction}
              disabled={!isActive}
              className={
                isActive
                  ? 'bg-green-600 px-4 py-2.5 rounded-lg'
                  : 'bg-slate-300 px-4 py-2.5 rounded-lg'
              }
            >
              <Text className={isActive ? 'text-white font-semibold' : 'text-slate-500 font-semibold'}>
                Exécuter
              </Text>
            </Pressable>
          </View>
        </View>

        {/* ====================================================== */}
        {/* EXERCICE 3 : CHOIX D'UNE CATÉGORIE                     */}
        {/* ====================================================== */}
        <View className="bg-white p-4 rounded-xl border border-slate-200 mb-4">
          <Text className="text-lg font-bold text-slate-800 mb-2">
            Exercice 3 : Choix d'une catégorie
          </Text>

          <Text className="text-base text-slate-700 mb-3">
            Catégorie sélectionnée :{' '}
            <Text className="font-bold text-blue-600">
              {selectedCategory ? selectedCategory : 'Aucune'}
            </Text>
          </Text>

          <View className="flex-row gap-2 flex-wrap">
            <Pressable
              onPress={() => choisirCategorie('Smartphone')}
              className={
                selectedCategory === 'Smartphone'
                  ? 'bg-blue-600 px-4 py-2.5 rounded-lg'
                  : 'bg-slate-200 px-4 py-2.5 rounded-lg'
              }
            >
              <Text
                className={
                  selectedCategory === 'Smartphone'
                    ? 'text-white font-semibold'
                    : 'text-slate-800 font-semibold'
                }
              >
                Smartphone
              </Text>
            </Pressable>

            <Pressable
              onPress={() => choisirCategorie('Informatique')}
              className={
                selectedCategory === 'Informatique'
                  ? 'bg-blue-600 px-4 py-2.5 rounded-lg'
                  : 'bg-slate-200 px-4 py-2.5 rounded-lg'
              }
            >
              <Text
                className={
                  selectedCategory === 'Informatique'
                    ? 'text-white font-semibold'
                    : 'text-slate-800 font-semibold'
                }
              >
                Informatique
              </Text>
            </Pressable>

            <Pressable
              onPress={() => choisirCategorie('Électroménager')}
              className={
                selectedCategory === 'Électroménager'
                  ? 'bg-blue-600 px-4 py-2.5 rounded-lg'
                  : 'bg-slate-200 px-4 py-2.5 rounded-lg'
              }
            >
              <Text
                className={
                  selectedCategory === 'Électroménager'
                    ? 'text-white font-semibold'
                    : 'text-slate-800 font-semibold'
                }
              >
                Électroménager
              </Text>
            </Pressable>
          </View>
        </View>

        {/* ====================================================== */}
        {/* EXERCICE 4 : QUANTITÉ ET PRIX                          */}
        {/* ====================================================== */}
        <View className="bg-white p-4 rounded-xl border border-slate-200 mb-8">
          <Text className="text-lg font-bold text-slate-800 mb-2">
            Exercice 4 : Quantité et prix
          </Text>

          <Text className="text-base text-slate-700 mb-1">
            Prix unitaire : <Text className="font-semibold">{unitPrice} DH</Text>
          </Text>
          <Text className="text-base text-slate-700 mb-1">
            Quantité : <Text className="font-bold text-blue-600">{quantity}</Text>
          </Text>
          <Text className="text-base text-slate-700 mb-3">
            Prix total : <Text className="font-bold text-green-600">{totalPrice} DH</Text>
          </Text>

          <View className="flex-row gap-2 flex-wrap">
            <Pressable
              onPress={ajouterQuantite}
              className="bg-blue-600 px-4 py-2.5 rounded-lg"
            >
              <Text className="text-white font-semibold">Ajouter une quantité</Text>
            </Pressable>

            <Pressable
              onPress={retirerQuantite}
              className="bg-amber-500 px-4 py-2.5 rounded-lg"
            >
              <Text className="text-white font-semibold">Retirer une quantité</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
