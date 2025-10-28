import { useNetInfo } from '@react-native-community/netinfo';
import { useLocalSearchParams, useNavigation } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { fetchPokemonDetails } from '../services/pokemonService';

const PokemonDetail = () => {
    const { identifier } = useLocalSearchParams(); 
    const navigation = useNavigation();
    const [pokemon, setPokemon] = useState(null);
    const [loading, setLoading] = useState(true);
        const netInfo = useNetInfo();

    useEffect(() => {
        if (!identifier) {
            setLoading(false);
            return; 
        }

        const loadDetails = async () => {
            setLoading(true);
            try {
                const details = await fetchPokemonDetails(identifier);
                setPokemon(details);

                navigation.setOptions({
                    title: `#${details.id} ${details.name.toUpperCase()}`,
                    /*
                    headerRight: () => (
                        <TouchableOpacity onPress={() => toggleFavorite(details.favoriteData)}>
                            <Ionicons 
                                name={isFavorite(details.id) ? "star" : "star-outline"} 
                                size={24} 
                                color="#f1c40f" 
                                style={{ marginRight: 15 }}
                            />
                        </TouchableOpacity>
                    ),
                    */
                });

            } catch (error) {
                setPokemon(null);
                if (!netInfo.isConnected) {
                    alert("No se pudo cargar el detalle. Estás desconectado.");
                } else {
                    console.error("Error fetching Pokemon details:", error);
                }
            } finally {
                setLoading(false);
            }
        };

        loadDetails();
        
    }, [identifier, navigation, netInfo.isConnected]); 

    const formatUnit = (value, unit) => {
        return `${(value / 10).toFixed(1)} ${unit}`;
    };

    if (loading) return <ActivityIndicator size="large" color="#3498db" style={styles.center} />;
    if (!pokemon) return <Text style={styles.centerText}>Pokémon no encontrado o error de conexión.</Text>;

    return (
        <ScrollView contentContainerStyle={styles.scrollContent}>
            <View style={styles.header}>
                <Image 
                    source={{ uri: pokemon.image }} 
                    style={styles.image} 
                    resizeMode="contain"
                />
                <Text style={styles.name}>{pokemon.name.toUpperCase()}</Text>
                <Text style={styles.typeText}>
                    Tipos: {pokemon.types.map(t => t.toUpperCase()).join(' / ')}
                </Text>
            </View>

            <View style={styles.infoBox}>
                <Text style={styles.infoTitle}>Descripción</Text>
                <Text style={styles.descriptionText}>{pokemon.description}</Text>
            </View>

            <View style={styles.statsContainer}>
                <Text style={styles.infoTitle}>Características</Text>
                
                <Text style={styles.statText}><Text style={styles.boldText}>Región:</Text> {pokemon.region.toUpperCase()}</Text>
                <Text style={styles.statText}><Text style={styles.boldText}>Altura:</Text> {formatUnit(pokemon.height, 'm')}</Text>
                <Text style={styles.statText}><Text style={styles.boldText}>Peso:</Text> {formatUnit(pokemon.weight, 'kg')}</Text>
                <Text style={styles.statText}><Text style={styles.boldText}>Habilidades:</Text> {pokemon.abilities.map(a => a.replace('-', ' ')).join(', ')}</Text>
            </View>

        </ScrollView>
    );
};
const styles = StyleSheet.create({
    scrollContent: { padding: 15, backgroundColor: '#fff' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    centerText: { textAlign: 'center', marginTop: 50, fontSize: 16 },
    header: { alignItems: 'center', paddingBottom: 20 },
    image: { width: 200, height: 200 },
    name: { fontSize: 30, fontWeight: 'bold', color: '#333' },
    typeText: { fontSize: 16, color: '#555', marginTop: 5 },
    infoBox: { marginTop: 15, padding: 15, backgroundColor: '#f9f9f9', borderRadius: 8 },
    statsContainer: { marginTop: 15, padding: 15, backgroundColor: '#e9eff4', borderRadius: 8 },
    infoTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 10, borderBottomWidth: 1, borderBottomColor: '#ddd', paddingBottom: 5 },
    descriptionText: { fontSize: 16, lineHeight: 24, color: '#444' },
    statText: { fontSize: 16, marginBottom: 5 },
    
    boldText: { fontWeight: 'bold' }
});

export default PokemonDetail;