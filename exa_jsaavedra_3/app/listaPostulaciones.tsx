import { View, Text, FlatList, Image, ActivityIndicator, StyleSheet, TouchableOpacity } from "react-native";
import { useState, useEffect } from "react";

export default function Postulantes() {
  const [postulantes, setPostulantes] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(false);

  const obtenerDatos = async () => {
    setCargando(true);
    setError(false);
    try {
      const respuesta = await fetch("https://randomuser.me/api/?results=12");
      const datos = await respuesta.json();
      setPostulantes(datos.results);
    } catch (e) {
      setError(true);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    obtenerDatos();
  }, []);

  if (cargando) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1a73e8" />
        <Text>Cargando aspirantes...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {error ? (
        <View style={styles.center}>
          <Text style={styles.errorTxt}>No se pudo cargar la lista</Text>
          <TouchableOpacity style={styles.btnRetry} onPress={obtenerDatos}>
            <Text style={{color: '#fff'}}>Reintentar</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={postulantes}
          keyExtractor={(item) => item.login.uuid}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={{ uri: item.picture.medium }} style={styles.foto} />
              <View style={styles.info}>
                <Text style={styles.nombre}>{item.name.first} {item.name.last}</Text>
                <Text style={styles.email}>{item.email}</Text>
                <Text style={styles.pais}>📍 {item.location.country}</Text>
              </View>
            </View>
          )}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f2f5', padding: 10 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  card: { 
    flexDirection: 'row', 
    backgroundColor: '#fff', 
    borderRadius: 12, 
    padding: 12, 
    marginBottom: 10, 
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
  },
  foto: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#ddd' },
  info: { marginLeft: 15, flex: 1 },
  nombre: { fontSize: 16, fontWeight: 'bold', color: '#2c3e50' },
  email: { fontSize: 13, color: '#7f8c8d' },
  pais: { fontSize: 12, color: '#1a73e8', marginTop: 4 },
  errorTxt: { color: 'red', marginBottom: 10 },
  btnRetry: { backgroundColor: '#1a73e8', padding: 10, borderRadius: 5 }
});