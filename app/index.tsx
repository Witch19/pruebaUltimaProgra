import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Link } from "expo-router";

export default function MenuPrincipal() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Admisión U</Text>
      <Text style={styles.subtitle}>Campus Express</Text>
      
      <Link href="/listaPostulaciones" asChild>
        <TouchableOpacity style={styles.button}><Text style={styles.btnText}>Postulantes (API)</Text></TouchableOpacity>
      </Link>

      <Link href="/puntajeAdmisión.tsx" asChild>
        <TouchableOpacity style={styles.button}><Text style={styles.btnText}>Puntaje de Admisión</Text></TouchableOpacity>
      </Link>

      <Link href="/matriculaBeca.tsx" asChild>
        <TouchableOpacity style={styles.button}><Text style={styles.btnText}>Matrícula y Beca</Text></TouchableOpacity>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#f0f2f5' },
  title: { fontSize: 32, fontWeight: 'bold', textAlign: 'center', color: '#1a73e8' },
  subtitle: { fontSize: 18, textAlign: 'center', marginBottom: 40, color: '#5f6368' },
  button: { backgroundColor: '#1a73e8', padding: 15, borderRadius: 10, marginBottom: 15, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '600' }
});