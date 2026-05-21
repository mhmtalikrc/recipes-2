import React from 'react';
import { Text, View } from 'react-native';

const EmptyList = () => {
  return (
    <View className="p-4 rounded border bg-white">
      <Text className="text-lg font-bold text-center">Henüz tarif yok.</Text>
      <Text className="text-center">Yeni tarif ekleyerek başlayabilirsin.</Text>
    </View>
  );
};

export default EmptyList;
