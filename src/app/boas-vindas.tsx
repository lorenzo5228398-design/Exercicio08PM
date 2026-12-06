import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function BoasVindas() {
  const { nome } = useLocalSearchParams<{ nome?: string }>();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.mensagem}>Bem-vindo(a), {nome ?? 'visitante'}!</Text>
      <Button title="Voltar" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, gap: 16 },
  mensagem: { fontSize: 22, fontWeight: 'bold', textAlign: 'center' },
});