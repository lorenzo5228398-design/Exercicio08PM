import { Button, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Produto } from '../types/produto';

export default function Resumo() {
  const { produto, quantidade } = useLocalSearchParams<{
    produto?: string;
    quantidade?: string;
  }>();
  const router = useRouter();

  const produtoObj: Produto | null = produto ? JSON.parse(produto) : null;
  const qtdNumero = Number(quantidade) || 0;
  const total = produtoObj ? produtoObj.preco * qtdNumero : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Resumo do Orçamento</Text>

      {produtoObj ? (
        <View style={styles.card}>
          <Text style={styles.texto}>Produto: {produtoObj.nome}</Text>
          <Text style={styles.texto}>
            Preço unitário: R$ {produtoObj.preco.toFixed(2).replace('.', ',')}
          </Text>
          <Text style={styles.texto}>Quantidade: {qtdNumero}</Text>
          <Text style={styles.total}>
            Total: R$ {total.toFixed(2).replace('.', ',')}
          </Text>
        </View>
      ) : (
        <Text style={styles.texto}>Nenhum produto recebido.</Text>
      )}

      <Button title="Voltar" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, gap: 16 },
  titulo: { fontSize: 22, fontWeight: 'bold', textAlign: 'center' },
  card: {
    padding: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    gap: 8,
  },
  texto: { fontSize: 16 },
  total: { fontSize: 18, fontWeight: 'bold', marginTop: 8 },
});