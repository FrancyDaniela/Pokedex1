import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const CardPokemon = ({ pokemon, onPress }) => {
  
  const { name, id } = pokemon;

  const cardColor = '#ffffff'; 

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: cardColor }]}
      onPress={onPress}
    >
      
      <View style={styles.infoContainer}>
        <Text style={styles.idText}>{`#${id || '?'}`}</Text>
        <Text style={styles.nameText}>{name.toUpperCase()}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    marginVertical: 4,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
    borderLeftWidth: 5,
    borderLeftColor: '#3498db',
  },
  image: {
    width: 60,
    height: 60,
    marginRight: 15,
  },
  infoContainer: {
    flex: 1,
  },
  idText: {
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: 'bold',
  },
  nameText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
});

export default CardPokemon;