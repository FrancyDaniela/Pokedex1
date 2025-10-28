import { useNetInfo } from '@react-native-community/netinfo';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { apiFetch } from '../services/pokemonService';

const getPokemonNameFromSpeciesUrl = (url) => {
  const parts = url.split('/');
  return parts[parts.length - 2];
};

const getEvolutionDetails = (chain) => {
  const evolutionList = [];
  let currentChain = chain;

  while (currentChain) {
    const speciesName = currentChain.species.name;
    const speciesId = getPokemonNameFromSpeciesUrl(currentChain.species.url);

    evolutionList.push({ name: speciesName, id: speciesId });

    currentChain = currentChain.evolves_to[0]; 
  }
  return evolutionList;
};

const EvolutionChain = ({ url }) => { 
  const [evolutions, setEvolutions] = useState([]);
  const [loading, setLoading] = useState(true);
  const netInfo = useNetInfo();
  const router = useRouter(); 

  useEffect(() => {
    if (!netInfo.isConnected) {
        setLoading(false);
        return; 
    }

    const fetchEvolutions = async () => {
      setLoading(true);
      try {
        const data = await apiFetch(url);
        const list = getEvolutionDetails(data.chain);
        setEvolutions(list);
      } catch (error) {
        setEvolutions([]);
      } finally {
        setLoading(false);
      }
    };
    fetchEvolutions();
  }, [url, netInfo.isConnected]);

  if (loading) return <ActivityIndicator size="small" style={styles.loading} />;
  if (evolutions.length === 0) return <Text style={styles.errorText}>No hay datos de evolución disponibles (¿Offline?).</Text>

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadena de Evolución:</Text>
      <View style={styles.chain}>
        {evolutions.map((evo, index) => (
          <React.Fragment key={evo.id}>
            <TouchableOpacity
              style={styles.pokemonButton}
              onPress={() => router.push({ pathname: '/PokemonDetail', params: { identifier: evo.name } })}
            >
              <Text style={styles.pokemonText}>{evo.name.toUpperCase()}</Text>
            </TouchableOpacity>
            {index < evolutions.length - 1 && (
              <Text style={styles.arrow}>{' -> '}</Text>
            )}
          </React.Fragment>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 10, borderTopWidth: 1, borderColor: '#ccc', marginTop: 15 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  chain: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' },
  pokemonButton: { 
    backgroundColor: '#3498db',
    padding: 8, 
    borderRadius: 5, 
    marginVertical: 4,
    marginRight: 5,
  },
  pokemonText: { color: 'white', fontWeight: 'bold', fontSize: 14 },
  arrow: { fontSize: 16, marginHorizontal: 5, color: '#555' },
  loading: { marginVertical: 10 },
  errorText: { color: 'gray', padding: 10 }
});

export default EvolutionChain;