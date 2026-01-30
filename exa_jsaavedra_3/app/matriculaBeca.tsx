import { View, Text, TextInput, Button, StyleSheet, Switch } from "react-native";
import { useState, useMemo } from "react";

export default function Matricula() {
  const [costo, setCosto] = useState("");
  const [creditos, setCreditos] = useState("");
  const [becaPct, setBecaPct] = useState(0);
  const [puntual, setPuntual] = useState(false);
  const [calc, setCalc] = useState(false);

  const res = useMemo(() => {
    if (!calc) return null;
    const sub = Number(costo) * Number(creditos);
    const vBeca = sub * (becaPct / 100);
    const vDesc = puntual ? (sub - vBeca) * 0.05 : 0;
    return { sub, vBeca, vDesc, total: sub - vBeca - vDesc };
  }, [calc, costo, creditos, becaPct, puntual]);

  return (
    <View style={styles.container}>
      <TextInput placeholder="Costo por crédito" keyboardType="numeric" onChangeText={setCosto} style={styles.input}/>
      <TextInput placeholder="Créditos" keyboardType="numeric" onChangeText={setCreditos} style={styles.input}/>
      
      <Text>Nivel de Beca:</Text>
      <View style={{flexDirection:'row', gap:10, marginBottom: 20}}>
        {[0, 25, 50].map(b => (
          <Button key={b} title={`${b}%`} onPress={() => setBecaPct(b)} color={becaPct === b ? "green" : "gray"}/>
        ))}
      </View>

      <View style={{flexDirection:'row', alignItems:'center', marginBottom: 20}}>
        <Text>¿Pago puntual? (-5%)</Text>
        <Switch value={puntual} onValueChange={setPuntual} />
      </View>

      <Button title="Calcular Total" onPress={() => setCalc(true)} color="darkblue" />

      {res && (
        <View style={styles.res}>
          <Text>Subtotal: ${res.sub}</Text>
          <Text>Beca: -${res.vBeca}</Text>
          <Text>Desc. Puntual: -${res.vDesc.toFixed(2)}</Text>
          <Text style={{fontSize: 20, fontWeight: 'bold'}}>Total: ${res.total.toFixed(2)}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  input: { borderBottomWidth: 1, marginBottom: 20, padding: 5 },
  res: { marginTop: 20, borderTopWidth: 1, paddingTop: 10 }
});