import { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TelaMural from './src/screens/telaMural/telaMural';
import TelaCadastro from './src/screens/telaCadastro/telaCadastro';

type Perfil = {
  id: string;
  name: string;
  position: string;
  bio: string;
  color: string;
};

type RootStackParamList = {
  mural: undefined;
  cadastro: undefined;
};

const CORES = ['#7c3aed', '#0ea5e9', '#f97316', '#10b981'];

// perfils
const perfils: Perfil[] = [
  {
    id: '1',
    name: 'João',
    position: 'Desenvolvedor',
    bio: 'Amo programar',
    color: '#7c3aed',
  },
  {
    id: '2',
    name: 'Maria',
    position: 'Designer',
    bio: 'Amo design',
    color: '#0ea5e9',
  },
  {
    id: '3',
    name: 'Pedro',
    position: 'Gerente',
    bio: 'Amo gerenciar',
    color: '#f97316',
  },
  {
    id: '4',
    name: 'Ana',
    position: 'Analista',
    bio: 'Amo analisar',
    color: '#10b981',
  },
];

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [perfil, setPerfil] = useState<Perfil[]>([]);

  const salvarPerfil = ({
  text,
  position,
  bio,
}: {
  text: string;
  position: string;
  bio: string;
}) => {
  const novoUsuario = {
    id: String(Date.now()),
    color: CORES[perfil.length % CORES.length],
    name: text,
    position,
    bio,
  };
  setPerfil([...perfil, novoUsuario]);
};

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#7c3aed' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
          contentStyle: { backgroundColor: '#f1f5f9' },
        }}
      >
        <Stack.Screen name="mural" options={{ title: 'Mural de Perfis' }}>
          {(props) => <TelaMural {...props} perfil={perfil} />}
        </Stack.Screen>

        <Stack.Screen name="cadastro" options={{ title: 'Novo Perfil' }}>
          {(props) => <TelaCadastro {...props} onSave={salvarPerfil} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
