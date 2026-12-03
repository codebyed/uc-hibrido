import { ScrollView, View } from "react-native";
import PerfilCartao from "../../components/perfilCartao/perfilCartao";
import Cartao from "../../components/cartao/cartao";
import Botao from "../../components/botao/botao";
import { styles } from "./style";

export default function TelaMural({navigation, perfil}: any) {
    return (
        <ScrollView contentContainerStyle={styles.lista}>
            <Cartao>
                <View>
                    <Botao text="Novo Perfil" onPress={() => navigation.navigate("cadastro")}/>
                </View>
            </Cartao>

            {perfil.map((p: any) => (
                <PerfilCartao
                    key={p.id}
                    name={p.name}
                    position={p.position}
                    bio={p.bio}
                    color={p.color}
                />
            ))}
        </ScrollView>
    );
}