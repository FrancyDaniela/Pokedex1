import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import useFavorites from '../hooks/useFavorites';

const FavoritesScreen = () => {
  const { favoritesArray, toggleFavorite } = useFavorites();
  const router = useRouter(); 

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />
      <View style={styles.infoContainer}>
        <Text style={styles.name}>{item.name.toUpperCase()}</Text>
        <Text style={styles.typeText}>{item.types.map(t => t.toUpperCase()).join(' / ')}</Text>
        
        <TouchableOpacity 
          style={styles.detailButton}
          onPress={() => router.push({ pathname: '/PokemonDetail', params: { identifier: item.name } })}
        >
            <Text style={styles.detailText}>Ver Detalles</Text>
        </TouchableOpacity>
      </View>
      
      <TouchableOpacity 
        style={styles.deleteButton}
        onPress={() => toggleFavorite(item)}
      >
        <Ionicons name="trash-bin-outline" size={24} color="#dc3545" />
      </TouchableOpacity>
    </View>
  );

  if (favoritesArray.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="star-outline" size={50} color="gray" />
        <Text style={styles.emptyText}>Aún no tienes Pokémons favoritos.</Text>
        <Text style={styles.emptyTextSmall}>Añade uno desde la pantalla de detalle.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={favoritesArray}
      keyExtractor={item => item.id.toString()}
      renderItem={renderItem}
      contentContainerStyle={styles.list}
    />
  );
};

const styles = StyleSheet.create({
  list: { padding: 10, backgroundColor: '#f5f5f5' },
  card: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 10,
    marginBottom: 10,
    padding: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  image: { width: 80, height: 80, marginRight: 15 },
  infoContainer: { flex: 1 },
  name: { fontSize: 18, fontWeight: 'bold' },
  typeText: { fontSize: 14, color: '#555' },
  detailButton: { marginTop: 5, padding: 5, backgroundColor: '#e0f7fa', borderRadius: 5, alignSelf: 'flex-start' },
  detailText: { color: '#00796b', fontWeight: 'bold' },
  deleteButton: { padding: 10 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  emptyText: { fontSize: 18, color: 'gray', marginTop: 10 },
  emptyTextSmall: { fontSize: 14, color: 'lightgray' },
});

export default FavoritesScreen;