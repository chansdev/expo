import { View, Text, Image, StyleSheet } from 'react-native';
 
export default function App() {
  return (
    <View style={styles.cartao}>
      <Image source={'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJ_sWm2CjSzQ5w8A5NMfWhyEg1k_W12N9ZxchH41jFg0n4T4P18_mhMmjJH3Sl0c4HWG4YYfRKlZzRyaf9n3SxPKns2vsy1-nVTPXDGIlx2A'} style={styles.foto} />
      <Text style={styles.nome}>...</Text>
      <Text style={styles.profissao}>...</Text>
    </View>

  );
}

 
const styles = StyleSheet.create({
  cartao: {
    alignItems: 'center',
    padding: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
  },
  foto: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  nome: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  profissao: {
    fontSize: 16,
    color: 'gray',
  }
});

