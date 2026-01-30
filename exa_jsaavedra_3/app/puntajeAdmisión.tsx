import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { useState, useMemo } from "react";

export default function Puntaje() {
  const [examen, setExamen] = useState("");
  const [promedio, setPromedio] = useState("");
  const [tipo, setTipo] = useState("Regular");
  const [calcular, setCalcular] = useState(false);

  const resultado = useMemo(() => {
    if (!calcular) return null;
    const ex = Number(examen);
    const pr = Number(promedio);

    if (ex < 0 || ex > 1000 || pr < 0 || pr > 10 || examen === "" || promedio === "") {
      return "Datos inválidos";
    }

    const prom1000 = (pr / 10) * 1000;
    const base = (ex * 0.70) + (prom1000 * 0.30);
    const bono = tipo === "Deportista" ? 30 : tipo === "Mérito académico" ? 50 : 0;
    const final = base + bono;

    return {
      final: final.toFixed(2),
      estado: final >= 750 ? "APTO" : "NO APTO"
    };
  }, [calcular, examen, promedio, tipo]);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Nota del examen (0-1000)</Text>
      <TextInput style={styles.input} keyboardType="numeric" onChangeText={(t) => {setExamen(t); setCalcular(false);}} value={examen} />

      <Text style={styles.label}>Promedio Colegio (0-10)</Text>
      <TextInput style={styles.input} keyboardType="numeric" onChangeText={(t) => {setPromedio(t); setCalcular(false);}} value={promedio} />

      <Text style={styles.label}>Tipo de Aspirante:</Text>
      <View style={styles.row}>
        {["Regular", "Deportista", "Mérito académico"].map((opcion) => (
          <TouchableOpacity 
            key={opcion} 
            style={[styles.chip, tipo === opcion && styles.chipActive]} 
            onPress={() => {setTipo(opcion); setCalcular(false);}}
          >
            <Text style={tipo === opcion ? styles.chipTextActive : styles.chipText}>{opcion}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.btnCalcular} onPress={() => setCalcular(true)}>
        <Text style={styles.btnText}>CALCULAR RESULTADO</Text>
      </TouchableOpacity>

      {resultado && (
        <View style={styles.resBox}>
          {resultado === "Datos inválidos" ? (
            <Text style={styles.error}>Error: Revisa los rangos (0-1000 y 0-10)</Text>
          ) : (
            <>
              <Text style={styles.resPuntaje}>{resultado.final} pts</Text>
              <Text style={[styles.resEstado, {color: resultado.estado === "APTO" ? "#2e7d32" : "#c62828"}]}>
                {resultado.estado}
              </Text>
            </>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  label: { fontSize: 14, fontWeight: 'bold', color: '#555', marginBottom: 5 },
  input: { borderBottomWidth: 2, borderBottomColor: '#1a73e8', marginBottom: 20, fontSize: 18, padding: 5 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 25 },
  chip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, backgroundColor: '#eee' },
  chipActive: { backgroundColor: '#1a73e8' },
  chipText: { color: '#333' },
  chipTextActive: { color: '#fff', fontWeight: 'bold' },
  btnCalcular: { backgroundColor: '#1a73e8', padding: 15, borderRadius: 8, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold' },
  resBox: { marginTop: 30, alignItems: 'center', padding: 20, backgroundColor: '#f8f9fa', borderRadius: 15 },
  resPuntaje: { fontSize: 36, fontWeight: 'bold' },
  resEstado: { fontSize: 24, fontWeight: 'bold', marginTop: 5 },
  error: { color: 'red', textAlign: 'center' }
});