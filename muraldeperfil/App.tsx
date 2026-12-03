import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import TelaMural from './src/screens/telaMural/telaMural';
import TelaCadastro from './src/screens/telaCadastro/telaCadastro';

type Perfil = {
  id: string;
  name: string;
  position: string;
  bio: string;
  color: string;
};

const CORES = ['#7c3aed', '#0ea5e9', '#f97316', '#10b981'];

export default function App() {
  const [tela, setTela] = useState<'mural' | 'cadastro'>('mural');
  const [perfil, setPerfil] = useState<Perfil[]>([]);

  // Navegação simples entre as duas telas, sem dependências extras
  const navigation = {
    navigate: (destino: string) =>
      setTela(destino === 'cadastro' ? 'cadastro' : 'mural'),
    goBack: () => setTela('mural'),
  };

  const salvarPerfil = ({
    text,
    position,
    bio,
  }: {
    text: string;
    position: string;
    bio: string;
  }) => {
    setPerfil((atuais) => [
      ...atuais,
      {
        id: String(Date.now()),
        name: text,
        position,
        bio,
        color: CORES[atuais.length % CORES.length],
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Mural de Perfis</Text>

      {tela === 'mural' ? (
        <TelaMural navigation={navigation} perfil={perfil} />
      ) : (
        <TelaCadastro navigation={navigation} onSave={salvarPerfil} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
    backgroundColor: '#f1f5f9',
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 16,
  },
});
