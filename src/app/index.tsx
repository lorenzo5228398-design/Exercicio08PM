import { useRouter } from 'expo-router';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Menu de Exercícios</Text>

      <Button
        title="1. Mensagem de boas-vindas"
        onPress={() => router.push('/telaInicial')}
      />

      <Button
        title="2. Resumo de orçamento"
        onPress={() => router.push('/orcamento')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    gap: 16,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
});