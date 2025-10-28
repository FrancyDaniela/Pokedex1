import { useNetInfo } from '@react-native-community/netinfo';
import { Picker } from '@react-native-picker/picker';
import { useNavigation, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Alert, Button, FlatList, StyleSheet, TextInput, View } from 'react-native';
import CardPokemon from '../components/CardPokemon';
import { fetchPokemonListByRegion, fetchPokemonListByType, fetchPokemonTypes, fetchRegions } from '../services/pokemonService';

const Home = () => {
  const [regions, setRegions] = useState([]);
  const [pokemonTypes, setPokemonTypes] = useState([]);
  const [selectedRegion, setSelectedRegion] = useState('kanto');
  const [selectedType, setSelectedType] = useState('all');
  const [allPokemons, setAllPokemons] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const netInfo = useNetInfo();
  const isOnline = netInfo.isConnected; 
  const router = useRouter(); 
  const navigation = useNavigation(); 

  useEffect(() => {
    navigation.setOptions({
      title: 'Pokédex',
      headerRight: () => (
        <Button
          title="Favoritos"
          color="#f1c40f"
          onPress={() => router.push('/Favorites')} 
        />
      ),
    });
  }, [navigation, router]);

  useEffect(() => {
    if (isOnline) {
      fetchRegions().then(data => setRegions(data.results));
      fetchPokemonTypes().then(data => setPokemonTypes(data));
    }
    loadPokemonList('region', selectedRegion); 
  }, [isOnline]);

  const loadPokemonList = async (filterBy, identifier) => {
    if (!isOnline) {
      Alert.alert("Offline", "No puedes cargar listas nuevas mientras estás desconectado.");
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      let data = [];
      if (filterBy === 'region') {
        data = await fetchPokemonListByRegion(identifier);
        setSelectedRegion(identifier);
        setSelectedType('all');
      } else if (filterBy === 'type') {
        data = await fetchPokemonListByType(identifier);
        setSelectedType(identifier);
        setSelectedRegion(null); 
      }
      setAllPokemons(data);
      setSearchTerm('');
    } catch (error) {
      console.error("Error al cargar la lista de Pokémon:", error);
      setAllPokemons([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredPokemons = useMemo(() => {
    if (!searchTerm) {
      return allPokemons;
    }
    const lowerCaseSearch = searchTerm.toLowerCase();
    return allPokemons.filter(pokemon => 
      pokemon.name.toLowerCase().includes(lowerCaseSearch)
    );
  }, [allPokemons, searchTerm]);

  const renderItem = ({ item }) => (
    <CardPokemon
      pokemon={item}
      onPress={() => router.push(`/${item.name}`)} 
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.selectorsContainer}>
        <Picker
          selectedValue={selectedRegion || 'kanto'}
          onValueChange={(itemValue) => loadPokemonList('region', itemValue)}
          enabled={isOnline && !loading}
          style={styles.picker}
        >
          <Picker.Item label="--- Seleccionar Región ---" value="kanto" />
          {regions.map(region => (
            <Picker.Item key={region.name} label={region.name.toUpperCase()} value={region.name} />
          ))}
        </Picker>
        <Picker
          selectedValue={selectedType}
          onValueChange={(itemValue) => 
            itemValue === 'all' 
              ? loadPokemonList('region', selectedRegion || 'kanto') 
              : loadPokemonList('type', itemValue)
          }
          enabled={isOnline && !loading}
          style={styles.picker}
        >
          <Picker.Item label="--- Filtrar por Tipo ---" value="all" />
          {pokemonTypes.map(type => (
            <Picker.Item key={type.name} label={type.name.toUpperCase()} value={type.name} />
          ))}
        </Picker>
      </View>

      <TextInput
        placeholder={isOnline ? "Buscar Pokémon por nombre..." : "Modo Offline: Búsqueda deshabilitada"}
        value={searchTerm}
        onChangeText={setSearchTerm}
        editable={isOnline && !loading}
        style={styles.input}
      />

      {loading ? (
        <ActivityIndicator size="large" color="#3498db" style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={filteredPokemons}
          keyExtractor={item => item.name}
          renderItem={renderItem}
          style={styles.list}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 10, backgroundColor: '#f5f5f5' },
    selectorsContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
    picker: { width: '48%', height: 40, backgroundColor: 'white', borderWidth: 1, borderColor: '#ccc', borderRadius: 5 },
    input: { height: 40, borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 10, borderRadius: 5, backgroundColor: 'white' },
    list: { flex: 1 },
});

export default Home;