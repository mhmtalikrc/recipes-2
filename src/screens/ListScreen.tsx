import React from 'react';
import { FlatList, Pressable, Text, TextInput, View } from 'react-native';
import { useRecipes } from '../hooks/useRecipes';
import RecipeCard from '../components/RecipeCard';
import EmptyList from '../components/EmptyList';

type Props = {
  onAdd: () => void;
  onDetail: (id: string) => void;
  onEdit: (id: string) => void;
};

const categories = ['Hepsi', 'Çorba', 'Kahvaltı', 'Tatlı'];

const ListScreen = ({ onAdd, onDetail, onEdit }: Props) => {
  const { data, isLoading, isError, refetch, isRefetching } = useRecipes();
  const [search, setSearch] = React.useState('');
  const [category, setCategory] = React.useState('Hepsi');

  const filteredRecipes = (data ?? []).filter((recipe) => {
    const matchesSearch = recipe.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'Hepsi' || recipe.category === category;
    return matchesSearch && matchesCategory;
  });

  if (isLoading) {
    return <Text className="p-4 text-lg">Yükleniyor...</Text>;
  }

  if (isError) {
    return <Text className="p-4 text-lg">Hata oluştu</Text>;
  }

  return (
    <View className="flex-1 p-4 gap-2">
      <View className="flex-row items-center justify-between gap-2">
        <Text className="text-lg font-bold">Tariflerim</Text>
        <Pressable onPress={onAdd} className="px-3 py-2 rounded bg-green-100">
          <Text className="text-green-800 font-bold">+ Yeni Tarif</Text>
        </Pressable>
      </View>

      <TextInput
        value={search}
        onChangeText={setSearch}
        placeholder="Tarif ara..."
        className="border rounded p-3 bg-white"
      />

      <View className="flex-row gap-2 flex-wrap">
        {categories.map((item) => (
          <Pressable
            key={item}
            onPress={() => setCategory(item)}
            className={
              category === item
                ? 'px-3 py-2 rounded-full bg-blue-100 border'
                : 'px-3 py-2 rounded-full bg-white border'
            }
          >
            <Text className={category === item ? 'text-blue-800 font-bold' : ''}>{item}</Text>
          </Pressable>
        ))}
      </View>

      <Text>
        Toplam: {data?.length ?? 0} | Favori: {(data ?? []).filter((item) => item.favori).length}
      </Text>

      <FlatList
        data={filteredRecipes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <RecipeCard recipe={item} onDetail={onDetail} onEdit={onEdit} />
        )}
        contentContainerStyle={{ gap: 8, paddingBottom: 24 }}
        ListEmptyComponent={<EmptyList />}
        refreshing={isRefetching}
        onRefresh={refetch}
      />
    </View>
  );
};

export default ListScreen;
