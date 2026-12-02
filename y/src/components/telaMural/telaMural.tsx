import { ScrollView, View } from 'react-native';
import PerfilCartao from '../perfilCartao/perfilCartao';
import Cartao from '../cartao/cartao';
import Botao from '../botao/botao';

export default function TelaMural({ navigation, perfil }: any) {
    return (
        <ScrollView>
            <Cartao>
                <View>
                    <Botao text="Novo Perfil" onPress={() => navigation.navigate('Cadastro')} />
                </View>
            </Cartao>

            {perfil.map((p: any) => (
                <PerfilCartao
                    key={p.id}
                    name={p.name}
                    position={p.position}
                    color={p.color}
                    bio={p.bio}
                />
            ))}
        </ScrollView>
    );
}