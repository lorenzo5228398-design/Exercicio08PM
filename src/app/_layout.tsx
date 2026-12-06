import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Início" }} />
      <Stack.Screen name="boas-vindas" options={{ title: "Boas-vindas" }} />
      <Stack.Screen name="orcamento" options={{ title: "Orçamento" }} />
      <Stack.Screen name="resumo" options={{ title: "Resumo" }} />
    </Stack>
  );
}