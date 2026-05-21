import React from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { useAddRecipe } from '../hooks/useRecipes';

type Props = {
  onBack: () => void;
};

const AddScreen = ({ onBack }: Props) => {
  const [name, setName] = React.useState('');
  const [category, setCategory] = React.useState('');
  const [time, setTime] = React.useState('');
  const { mutate: addRecipe, isPending } = useAddRecipe();

  const saveRecipe = () => {
    if (!name.trim() || !category.trim() || !time.trim()) {
      return;
    }

    addRecipe(
      {
        id: Date.now().toString(),
        name,
        category,
        time: Number(time),
        favori: false,
      },
      {
        onSuccess: onBack,
      }
    );
  };

  return (
    <View className="flex-1 p-4 gap-2">
      <Text className="text-lg font-bold">Yeni Tarif Ekle</Text>

      <TextInput value={name} onChangeText={setName} placeholder="Ad" className="border rounded p-3 bg-white" />
      <TextInput value={category} onChangeText={setCategory} placeholder="Kategori" className="border rounded p-3 bg-white" />
      <TextInput value={time} onChangeText={setTime} placeholder="Süre" keyboardType="numeric" className="border rounded p-3 bg-white" />

      <Pressable onPress={saveRecipe} className="p-3 rounded bg-green-100">
        <Text className="text-green-800 font-bold text-center">{isPending ? 'Kaydediliyor...' : 'Kaydet'}</Text>
      </Pressable>

      <Pressable onPress={onBack} className="p-3 rounded bg-gray-200">
        <Text className="text-center">Geri</Text>
      </Pressable>
    </View>
  );
};

export default AddScreen;
