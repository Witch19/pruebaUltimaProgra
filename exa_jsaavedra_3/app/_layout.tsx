// app/_layout.js
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      
      <Stack.Screen name="listaPostulaciones" options={{ title: "Postulantes" }} />
      <Stack.Screen name="puntajeAdmision" options={{ title: "Puntaje" }} />
      <Stack.Screen name="matriculaBeca" options={{ title: "Matrícula" }} />

    </Stack>
  );
}