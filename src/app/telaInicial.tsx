import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

export default function TelaInicial() {
  const [nome, setNome] = useState('');
  const router = useRouter();

  function irParaBoasVindas() {
    if (!nome.trim()) return;

    router.push({
      pathname: '/boas-vindas',
      params: { nome: nome.trim() },
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Digite seu nome</Text>

      <TextInput
        style={styles.input}
        placeholder="Seu nome aqui"
        value={nome}
        onChangeText={setNome}
      />

      <Button title="Continuar" onPress={irParaBoasVindas} />

      {/* Botão opcional para acessar o Exercício 2 */}
      <View style={styles.espaco}>
        <Button
          title="Ir para Orçamento (Ex. 2)"
          onPress={() => router.push('/orcamento')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, gap: 12 },
  titulo: { fontSize: 20, fontWeight: 'bold' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
  },
  espaco: { marginTop: 20 },
});