import React from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { useRecipe, useUpdateRecipe } from '../hooks/useRecipes';

type Props = {
  id: string;
  onBack: () => void;
};

const EditScreen = ({ id, onBack }: Props) => {
  const { data, isLoading, isError } = useRecipe(id);
  const { mutate: updateRecipe, isPending } = useUpdateRecipe();
  const [name, setName] = React.useState('');
  const [category, setCategory] = React.useState('');
  const [time, setTime] = React.useState('');
  const [favori, setFavori] = React.useState(false);

  React.useEffect(() => {
    if (data) {
      setName(data.name);
      setCategory(data.category);
      setTime(String(data.time));
      setFavori(data.favori);
    }
  }, [data]);

  const saveRecipe = () => {
    updateRecipe(
      {
        id,
        name,
        category,
        time: Number(time),
        favori,
      },
      {
        onSuccess: onBack,
      }
    );
  };

  if (isLoading) return <Text className="p-4 text-lg">Yükleniyor...</Text>;
  if (isError) return <Text className="p-4 text-lg">Hata oluştu</Text>;

  return (
    <View className="flex-1 p-4 gap-2">
      <Text className="text-lg font-bold">Tarif Düzenle</Text>

      <TextInput value={name} onChangeText={setName} placeholder="Ad" className="border rounded p-3 bg-white" />
      <TextInput value={category} onChangeText={setCategory} placeholder="Kategori" className="border rounded p-3 bg-white" />
      <TextInput value={time} onChangeText={setTime} placeholder="Süre" keyboardType="numeric" className="border rounded p-3 bg-white" />

      <Pressable onPress={() => setFavori(!favori)} className="p-3 rounded bg-white border">
        <Text className={favori ? 'text-yellow-500 text-lg font-bold' : 'text-gray-500 text-lg font-bold'}>
          {favori ? '★ Favori' : '☆ Favori değil'}
        </Text>
      </Pressable>

      <Pressable onPress={saveRecipe} className="p-3 rounded bg-green-100">
        <Text className="text-green-800 font-bold text-center">{isPending ? 'Kaydediliyor...' : 'Kaydet'}</Text>
      </Pressable>

      <Pressable onPress={onBack} className="p-3 rounded bg-gray-200">
        <Text className="text-center">Geri</Text>
      </Pressable>
    </View>
  );
};

export default EditScreen;
