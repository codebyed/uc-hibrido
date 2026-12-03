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
 *
 * Explicação TOKEN POR TOKEN da linha:
 *   const Stack = createNativeStackNavigator<RootStackParamList>();
 *    |     |    |    |                       |                    |  |
 *    |     |    |    |                       |                    |  +-- ;  Fim da declaração
 *    |     |    |    |                       |                    +-- ()  Chama a função (executa)
 *    |     |    |    |                       +-- <Tipo>  Generics TypeScript - passa RootStackParamList
 *    |     |    |    +-- createNativeStackNavigator  Função do '@react-navigation/native-stack'
 *    |     |    +-- =  Atribuição - guarda retorno na constante
 *    |     +-- Stack  Nome da constante (tem Navigator, Screen, Group)
 *    +-- const  Declara constante imutável (nao pode reatribuir)
 *
 * O que cada token FAZ na prática:
 *   const           -> "Vou criar uma constante chamada Stack"
 *   Stack           -> "Nome da constante (uso <Stack.Navigator> depois)"
 *   =               -> "Guarde o resultado da direita aqui"
 *   createNativeStackNavigator -> "Fabrica de navegadores nativos (React Navigation)"
 *   <RootStackParamList> -> "Tipo para validar rotas/params (type-safe)"
 *   ()              -> "EXECUTE a função agora (factory pattern)"
 *   ;               -> "Fim da instrução"
 *
 * Resumo: Cria objeto Stack tipado que sabe quais rotas existem
 *         e vira a "entrada" para <Stack.Navigator> e <Stack.Screen>.
 */
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  /**
   * Estado que guarda a lista de perfis exibida no mural.
   * Inicia vazio ([]). Para começar com os exemplos, use: useState<Perfil[]>(perfils)
   *
   * Explicação TOKEN POR TOKEN da linha:
   *   const [perfil, setPerfil] = useState<Perfil[]>([]);
   *    |    |        |          |             |      |
   *    |    |        |          |             |      +-- []  Valor inicial (array vazio)
   *    |    |        |          |             +-- <Perfil[]>  Generics - tipo do estado
   *    |    |        |          +-- useState  Hook React - cria estado reativo
   *    |    |        +-- =  Atribuição - resultado do useState vai para a esquerda
   *    |    +-- [perfil, setPerfil]  Desestruturação array - pega valor e setter
   *    +-- const  Declara constante (o array [valor, setter] não muda, só o conteúdo)
   *
   * Como funciona na prática:
   *   1. Primeira renderização: perfil = [] (array vazio)
   *   2. Chama setPerfil(novaLista) -> React agenda re-render
   *   3. Próxima renderização: perfil = novaLista (valor atualizado)
   *   4. TypeScript garante: só arrays de Perfil sao aceitos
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

  /**
   * Renderiza a estrutura de navegação principal.
   *
   * NavigationContainer: obrigatório para apps com React Navigation.
   * Envolve toda a estrutura de navegação.
   *
   * Stack.Navigator: gerencia a pilha de telas (última aberta fica por cima).
   * screenOptions: configurações visuais comuns a TODAS as telas da pilha:
   *   - headerStyle: backgroundColor roxo (#7c3aed)
   *   - headerTintColor: branco (#fff) para textos/ícones
   *   - headerTitleStyle: fontWeight bold (negrito)
   *   - contentStyle: backgroundColor cinza claro (#f1f5f9)
   * Vantagem: define tudo em UM lugar, não repete em cada tela.
   *
   * TELA 1 (mural): passa lista 'perfil' via render prop.
   * TELA 2 (cadastro): passa função 'salvarPerfil' como onSave via render prop.
   */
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
        {/* TELA 1: Mural de Perfis - name="mural" - passa perfil via render prop */}
        <Stack.Screen name="mural" options={{ title: 'Mural de Perfis' }}>
          {(props) => <TelaMural {...props} perfil={perfil} />}
        </Stack.Screen>

        {/* TELA 2: Cadastro de Perfil - name="cadastro" - passa onSave via render prop */}
        <Stack.Screen name="cadastro" options={{ title: 'Novo Perfil' }}>
          {(props) => <TelaCadastro {...props} onSave={salvarPerfil} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
