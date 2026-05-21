import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Recipe } from '../types/recipe';
import { useDeleteRecipe, useUpdateRecipe } from '../hooks/useRecipes';

type Props = {
  recipe: Recipe;
  onDetail: () => void;
  onEdit: () => void;
};

export default function RecipeCard({ recipe, onDetail, onEdit }: Props) {
  const updateRecipe = useUpdateRecipe();
  const deleteRecipe = useDeleteRecipe();

  return (
    <Pressable onPress={onDetail} style={{
      backgroundColor: 'white',
      borderRadius: 14,
      padding: 14,
      marginBottom: 12,
      borderWidth: 1,
      borderColor: '#e5e7eb'
    }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{recipe.name}</Text>

        <Pressable
          onPress={() => updateRecipe.mutate({ ...recipe, favori: !recipe.favori })}
        >
          <Text style={{ fontSize: 24, color: recipe.favori ? '#facc15' : '#9ca3af' }}>
            {recipe.favori ? '★' : '☆'}
          </Text>
        </Pressable>
      </View>

      <View style={{
        alignSelf: 'flex-start',
        backgroundColor: '#dbeafe',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
        marginTop: 8
      }}>
        <Text style={{ color: '#1d4ed8', fontWeight: '600' }}>{recipe.category}</Text>
      </View>


      <View style={{ flexDirection: 'row', gap: 10, marginTop: 12 }}>
        <Pressable onPress={onEdit} style={{
          backgroundColor: '#2563eb',
          paddingHorizontal: 14,
          paddingVertical: 8,
          borderRadius: 8
        }}>
          <Text style={{ color: 'white', fontWeight: 'bold' }}>Düzenle</Text>
        </Pressable>

        <Pressable
          onPress={() => deleteRecipe.mutate(recipe.id)}
          style={{
            backgroundColor: '#dc2626',
            paddingHorizontal: 14,
            paddingVertical: 8,
            borderRadius: 8
          }}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>Sil</Text>
        </Pressable>
      </View>
    </Pressable>
  );
}