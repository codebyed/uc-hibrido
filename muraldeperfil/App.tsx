import { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TelaMural from './src/screens/telaMural/telaMural';
import TelaCadastro from './src/screens/telaCadastro/telaCadastro';

/**
 * Define a estrutura de um Perfil.
 * Cada perfil tem: id único, nome, cargo, biografia e cor do card.
 */
type Perfil = {
  id: string;
  name: string;
  position: string;
  bio: string;
  color: string;
};

/**
 * Define as rotas da navegação (pilha de telas).
 * - 'mural': tela principal que lista os perfis
 * - 'cadastro': tela para adicionar novo perfil
 * Ambas não recebem parâmetros extras (undefined).
 */
type RootStackParamList = {
  mural: undefined;
  cadastro: undefined;
};

/**
 * Array de cores usadas para colorir os cards dos perfis.
 * As cores se repetem ciclicamente conforme novos perfis são adicionados.
 */
const CORES = ['#7c3aed', '#0ea5e9', '#f97316', '#10b981'];

/**
 * Perfis de exemplo (dados iniciais).
 * Podem ser usados para popular o estado inicial se desejado.
 */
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

/**
 * Cria o navegador de pilha (Stack Navigator) tipado com TypeScript.
 * O tipo RootStackParamList garante que só existam as rotas 'mural' e 'cadastro'.
 */
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  /**
   * Estado que guarda a lista de perfis exibida no mural.
   * Inicia vazio ([]). Para começar com os exemplos, use: useState<Perfil[]>(perfils)
   */
  const [perfil, setPerfil] = useState<Perfil[]>([]);

  /**
   * Função chamada pela tela de cadastro ao salvar um novo perfil.
   * Recebe: text (nome), position (cargo), bio (biografia).
   * Cria um novo objeto de perfil com ID único e cor alternada,
   * e adiciona ao final da lista atual.
   */
  const salvarPerfil = ({
    text,
    position,
    bio,
  }: {
    text: string;
    position: string;
    bio: string;
  }) => {
    // Cria o novo usuário com dados vindos do formulário
    const novoUsuario = {
      id: String(Date.now()), // ID único baseado no timestamp atual
      color: CORES[perfil.length % CORES.length], // Alterna cores automaticamente
      name: text,
      position,
      bio,
    };
    // Atualiza o estado: copia a lista antiga e adiciona o novo no final
    setPerfil([...perfil, novoUsuario]);
  };

  return (
    /**
     * NavigationContainer: obrigatório para apps com React Navigation.
     * Envolve toda a estrutura de navegação.
     */
    <NavigationContainer>
      /**
       * Stack.Navigator: gerencia a pilha de telas (última aberta fica por cima).
       * screenOptions: configurações visuais comuns a TODAS as telas da pilha.
       */
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#7c3aed' }, // Cor de fundo do header (barra superior)
          headerTintColor: '#fff',                     // Cor do texto/ícones do header
          headerTitleStyle: { fontWeight: 'bold' },    // Título em negrito
          contentStyle: { backgroundColor: '#f1f5f9' }, // Cor de fundo da área de conteúdo
        }}
      >
        /* TELA 1: Mural de Perfis
           name="mural" - identificador da rota
           options.title - texto que aparece no header
           Passa a lista 'perfil' para o componente TelaMural via props */
        <Stack.Screen name="mural" options={{ title: 'Mural de Perfis' }}>
          {(props) => <TelaMural {...props} perfil={perfil} />}
        </Stack.Screen>

        /* TELA 2: Cadastro de Perfil
           name="cadastro" - identificador da rota
           options.title - texto que aparece no header
           Passa a funcao 'salvarPerfil' (chamada de onSave) para TelaCadastro */
        <Stack.Screen name="cadastro" options={{ title: 'Novo Perfil' }}>
          {(props) => <TelaCadastro {...props} onSave={salvarPerfil} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
