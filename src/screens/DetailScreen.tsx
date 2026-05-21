import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useDeleteRecipe, useRecipe } from '../hooks/useRecipes';

type Props = {
  id: string;
  onBack: () => void;
  onEdit: (id: string) => void;
};

const DetailScreen = ({ id, onBack, onEdit }: Props) => {
  const { data, isLoading, isError } = useRecipe(id);
  const { mutate: deleteRecipe } = useDeleteRecipe();

  if (isLoading) return <Text className="p-4 text-lg">Yükleniyor...</Text>;
  if (isError || !data) return <Text className="p-4 text-lg">Hata oluştu</Text>;

  return (
    <View className="flex-1 p-4 gap-2">
      <View className="p-4 rounded border bg-white gap-2">
        <Text className="text-lg font-bold">{data.name}</Text>
        <Text className="px-2 py-1 rounded-full bg-blue-100 text-blue-800 self-start">{data.category}</Text>
        <Text>Süre: {data.time} dk</Text>
        <Text className={data.favori ? 'text-yellow-500 text-lg font-bold' : 'text-gray-500 text-lg font-bold'}>
          {data.favori ? '★ Favori' : '☆ Favori değil'}
        </Text>
      </View>

      <Pressable onPress={() => onEdit(id)} className="p-3 rounded bg-gray-200">
        <Text className="text-center">Düzenle</Text>
      </Pressable>

      <Pressable
        onPress={() => deleteRecipe(id, { onSuccess: onBack })}
        className="p-3 rounded bg-red-100"
      >
        <Text className="text-red-700 text-center font-bold">Sil</Text>
      </Pressable>

      <Pressable onPress={onBack} className="p-3 rounded bg-gray-200">
        <Text className="text-center">Geri</Text>
      </Pressable>
    </View>
  );
};

export default DetailScreen;
