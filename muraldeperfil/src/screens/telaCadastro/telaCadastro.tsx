import { useState } from 'react';
import { View, ScrollView, Text, TextInput} from "react-native";
import Botao from '../../components/botao/botao'
import { styles } from './style';

export default function TelaCadastro({ navigation, onSave }: any) {
  const [text, setText] = useState('');
  const [position, setPosition] = useState('');
  const [bio, setBio] = useState('');
  const [error, setError] = useState('');

  const salvar = () => {
    if (text.trim() === '' || position.trim() === '' || bio.trim() === '') {
      setError("Preencha o nome, o cargo e a bio.");
      return;
    }
    setError("");
    onSave({ text, position, bio });
    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.tela}>
      <Text style={styles.label}>Nome</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu Nome!"
        value={text}
        onChangeText={setText}
      />

      <Text style={styles.label}>Cargo</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu Cargo!"
        value={position}
        onChangeText={setPosition}
      />

      <Text style={styles.label}>Bio</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite sua Bio!"
        value={bio}
        onChangeText={setBio}
      />

      {error !== "" && <Text style={styles.erro}>{error}</Text>}

      <View style={styles.linhaBotao}>
        <Botao text="Salvar Perfil" active onPress={salvar} />
      </View>
    </ScrollView>
  );
}
