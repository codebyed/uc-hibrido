import { ScrollView, Text, TextInput, View } from 'react-native';
import { styles } from './styles';
import { useState } from 'react';
import Botao from '../botao/botao';

export default function TelaCadastro({ onSave }: any) {
    const [name, setName] = useState('');
    const [position, setPosition] = useState('');
    const [bio, setBio] = useState('');
    const [error, setError] = useState('');

    const salvar = () => {
        if (name.trim() === '' || position.trim() === '' || bio.trim() === '') {
            setError('Preencha todos os campos');
            return;
        }

        setError('');
        onSave(name, position, bio);
    };

    return (
        <ScrollView contentContainerStyle={styles.tela}>
            <Text style={styles.label}>Nome</Text>
            <TextInput
                style={styles.input}
                placeholder="ex: Edigelson Nascimento Conceicao"
                value={name}
                onChangeText={setName}
            />

            <Text style={styles.label}>Cargo</Text>
            <TextInput
                style={styles.input}
                placeholder="Digite seu cargo"
                value={position}
                onChangeText={setPosition}
            />

            <Text style={styles.label}>Bio</Text>
            <TextInput
                style={styles.input}
                placeholder="Digite sua bio"
                value={bio}
                onChangeText={setBio}
            />

            {error !== '' && <Text style={styles.error}>{error}</Text>}

            <View style={styles.linhaBotao}>
                <Botao text="Salvar Perfil" active onPress={salvar} />
            </View>
        </ScrollView>
    );
}
