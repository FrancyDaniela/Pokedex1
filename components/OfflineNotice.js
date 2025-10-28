import { Ionicons } from '@expo/vector-icons';
import { useNetInfo } from '@react-native-community/netinfo';
import { StyleSheet, Text, View } from 'react-native';

const OfflineNotice = () => {
  const netInfo = useNetInfo();
  const isOnline = netInfo.isConnected;

  if (isOnline === false) {
    return (
      <View style={styles.container}>
        <Ionicons name="warning-outline" size={20} color="white" />
        <Text style={styles.text}>Estás sin conexión. Algunos datos podrían ser viejos.</Text>
      </View>
    );
  }
  return null;
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#dc3545', 
    height: 30,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  text: {
    color: 'white',
    marginLeft: 8,
    fontSize: 12,
  },
});

export default OfflineNotice;