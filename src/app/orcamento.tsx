import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Button,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Produto } from '../types/produto';

const PRODUTOS: Produto[] = [
  { nome: 'Caderno', preco: 25.5 },
  { nome: 'Mochila', preco: 149.9 },
  { nome: 'Caneta', preco: 4.75 },
];

export default function Orcamento() {
  const [produtoSelecionado, setProdutoSelecionado] = useState<Produto>(PRODUTOS[0]);
  const [quantidade, setQuantidade] = useState('1');
  const router = useRouter();

  function verResumo() {
    router.push({
      pathname: '/resumo',
      params: {
        produto: JSON.stringify(produtoSelecionado),
        quantidade,
      },
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Selecione um produto</Text>

      {PRODUTOS.map((item) => {
        const selecionado = item.nome === produtoSelecionado.nome;

        return (
          <TouchableOpacity
            key={item.nome}
            style={[styles.item, selecionado && styles.itemSelecionado]}
            onPress={() => setProdutoSelecionado(item)}
          >
            <Text style={styles.itemTexto}>
              {item.nome} — R$ {item.preco.toFixed(2).replace('.', ',')}
            </Text>
          </TouchableOpacity>
        );
      })}

      <Text style={styles.label}>Quantidade:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={quantidade}
        onChangeText={setQuantidade}
      />

      <Button title="Ver resumo" onPress={verResumo} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, gap: 12 },
  titulo: { fontSize: 20, fontWeight: 'bold', marginBottom: 4 },
  label: { fontSize: 16, marginTop: 8 },
  item: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
  },
  itemSelecionado: {
    borderColor: '#007AFF',
    backgroundColor: '#E6F2FF',
  },
  itemTexto: { fontSize: 16 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
  },
});