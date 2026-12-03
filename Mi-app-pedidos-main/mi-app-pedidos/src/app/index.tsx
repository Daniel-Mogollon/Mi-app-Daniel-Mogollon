import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen() {
  const [cantidad, setCantidad] = useState(0);
  return (
<View style={styles.controles}>
  <TouchableOpacity
    style={styles.boton}
    onPress={() => setCantidad(cantidad - 1)}
  >
    <Text style={styles.textoBoton}>-</Text>
  </TouchableOpacity>

  <Text style={styles.cantidadTexto}>
    {cantidad}
  </Text>

  <TouchableOpacity
    style={styles.boton}
    onPress={() => setCantidad(actual => Math.min(10, actual + 1))}
  >
    <Text style={styles.textoBoton}>+</Text>
  </TouchableOpacity>
</View>
  );
}

const styles = StyleSheet.create({
  controles: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    padding: 20,
  },
  boton: {
    backgroundColor: '#007AFF',
    padding: 10,
    borderRadius: 5,
  },
  textoBoton: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  cantidadTexto: {
    fontSize: 16,
    fontWeight: 'bold',
    marginHorizontal: 20,
  },
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    elevation: 3,
  },
  nombreProducto: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 5,
  },
  precio: {
    fontSize: 16,
    color: '#666',
    marginBottom: 15,
  },
});