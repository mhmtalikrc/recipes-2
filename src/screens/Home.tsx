import React from 'react';
import { View } from 'react-native';
import ListScreen from './ListScreen';
import AddScreen from './AddScreen';
import DetailScreen from './DetailScreen';
import EditScreen from './EditScreen';

type Screen = 'list' | 'add' | 'detail' | 'edit';

const Home = () => {
  const [screen, setScreen] = React.useState<Screen>('list');
  const [selectedId, setSelectedId] = React.useState('');

  const openDetail = (id: string) => {
    setSelectedId(id);
    setScreen('detail');
  };

  const openEdit = (id: string) => {
    setSelectedId(id);
    setScreen('edit');
  };

  return (
    <View className="flex-1 bg-gray-100">
      {screen === 'list' && (
        <ListScreen
          onAdd={() => setScreen('add')}
          onDetail={openDetail}
          onEdit={openEdit}
        />
      )}

      {screen === 'add' && <AddScreen onBack={() => setScreen('list')} />}

      {screen === 'detail' && (
        <DetailScreen
          id={selectedId}
          onBack={() => setScreen('list')}
          onEdit={openEdit}
        />
      )}

      {screen === 'edit' && <EditScreen id={selectedId} onBack={() => setScreen('list')} />}
    </View>
  );
};

export default Home;
