# Trabalho 1 - Dividir e Conquistar (Divide and Conquer)

**Número do trabalho:** 1 <br>
**Conteúdo da Disciplina: Dividir e Conquistar (Divide and Conquer)**

## Alunos

| Matrícula |          Nome Completo           |
| :-------: | :------------------------------: |
| 200041959 | Mauricio Machado Fernandes Filho |

## Descrição

Este projeto implementa o **Quest Introduction Planner**, uma aplicação web interativa desenvolvida para demonstrar e visualizar algoritmos clássicos de divisão e conquista em um contexto gamificado. A aplicação simula um sistema de planejamento de missões em um jogo de RPG, onde o objetivo é encontrar as missões mais próximas entre si e identificar as áreas com maior densidade de missões no mapa.

O sistema utiliza dois algoritmos fundamentais de divisão e conquista:
1. **Closest Pair of Points** - Para encontrar o par de pontos (missões) mais próximos
2. **Median of Medians** - Para análise de densidade e divisão eficiente do espaço

## Tecnologias Utilizadas

### Frontend

- **HTML5** - Estrutura da interface web
- **CSS3** - Estilização e design responsivo com gradientes e animações
- **JavaScript (ES6+)** - Lógica da aplicação e implementação dos algoritmos
- **Canvas API** - Renderização interativa do mapa de missões com grade de fundo

### Algoritmos e Estruturas de Dados

- **Algoritmo Closest Pair** - Implementação completa com visualização passo a passo
- **Algoritmo Median of Medians** - Seleção determinística em tempo linear
- **Divisão e Conquista** - Paradigma aplicado em ambos os algoritmos
- **Estruturas Geométricas** - Manipulação de pontos 2D e cálculos de distância

## Funcionalidades Principais

### 🎯 **Colocação Interativa de Missões**

- Clique em qualquer lugar do canvas para adicionar uma missão
- Cada missão é representada por um círculo numerado
- Coordenadas exibidas abaixo de cada marcador
- Grade de fundo para referência visual
- Suporte para quantidade ilimitada de missões

### 🔍 **Algoritmo Closest Pair of Points**

- Encontra os dois pontos mais próximos no mapa
- Implementação eficiente usando divisão e conquista: O(n log n)
- Visualização passo a passo do algoritmo
- Destaque visual do par encontrado (círculos verdes)
- Linha amarela conectando o par mais próximo
- Exibição da distância calculada
- Painel mostrando níveis de recursão e divisões

### 📍 **Análise de Densidade com Median of Medians**

- Encontra a mediana das coordenadas X e Y em tempo linear O(n)
- Divide o mapa em 4 quadrantes usando as medianas
- Conta missões em cada quadrante
- Identifica a seção com maior densidade
- Visualização colorida dos quadrantes:
  - Noroeste (NW): Azul claro
  - Nordeste (NE): Roxo claro
  - Sudoeste (SW): Verde claro
  - Sudeste (SE): Laranja claro
- Quadrante mais denso destacado com borda verde brilhante
- Linhas vermelhas tracejadas indicando as medianas

### 📊 **Visualização e Feedback**

- **Painel de Estatísticas**: Mostra contagem de missões e distância mínima
- **Painel de Passos**: Exibe execução detalhada dos algoritmos com indentação por nível
- **Painel de Resultados**: Lista os pares encontrados com coordenadas e distâncias
- **Painel de Densidade**: Mostra contagem e porcentagem por quadrante
- Cores temáticas (roxo e azul) para interface moderna
- Animações suaves para feedback visual

### 🎮 **Controles da Aplicação**

- **Find Closest Pairs**: Executa algoritmo de par mais próximo
- **Find Densest Section**: Executa análise de densidade
- **Reset Visualization**: Limpa resultados mantendo as missões
- **Clear Map**: Remove todas as missões e resultados

## Algoritmos Implementados

### 1. Closest Pair of Points (Par de Pontos Mais Próximo)

#### Descrição do Algoritmo

O algoritmo de Par de Pontos Mais Próximo utiliza a técnica de **Divisão e Conquista** para encontrar eficientemente os dois pontos mais próximos em um conjunto de pontos bidimensionais.

#### Complexidade

- **Complexidade de Tempo**: O(n log n)
- **Complexidade de Espaço**: O(n)

#### Como Funciona

1. **Pré-processamento**:
   - Ordena todos os pontos por coordenada X: O(n log n)
   - Ordena todos os pontos por coordenada Y: O(n log n)

2. **Caso Base**:
   - Se há 3 ou menos pontos, usa força bruta
   - Complexidade: O(1)

3. **Divisão**:
   - Divide o conjunto ao meio usando a mediana da coordenada X
   - Cria linha divisória vertical

4. **Conquista**:
   - Recursivamente encontra o par mais próximo no lado esquerdo: T(n/2)
   - Recursivamente encontra o par mais próximo no lado direito: T(n/2)
   - Determina a menor distância: d = min(d_esquerda, d_direita)

5. **Combinação**:
   - Cria uma "faixa" (strip) com todos os pontos dentro da distância d da linha divisória
   - Ordena os pontos da faixa por coordenada Y
   - Verifica pares de pontos na faixa que podem estar mais próximos que d
   - Cada ponto precisa verificar no máximo 7 outros pontos: O(n)

6. **Retorno**:
   - Retorna o menor par encontrado entre as recursões e a verificação da faixa

#### Exemplo Visual

```
Passo 1: Ordena pontos por X e Y
Passo 2: Divide ao meio (4 pontos à esquerda, 4 à direita)
Passo 3: Processa lado esquerdo
  - Divide novamente (2 e 2)
  - Usa força bruta em grupos pequenos
  - Retorna menor distância esquerda: 50 unidades
Passo 4: Processa lado direito
  - Divide novamente (2 e 2)
  - Usa força bruta em grupos pequenos
  - Retorna menor distância direita: 45 unidades
Passo 5: Verifica faixa central (d = 45)
  - Encontra pontos dentro de 45 unidades da linha divisória
  - Descobre par com distância 38 unidades
Passo 6: Retorna par mais próximo: 38 unidades
```

### 2. Median of Medians (Mediana das Medianas)

#### Descrição do Algoritmo

O algoritmo **Median of Medians** é utilizado para encontrar o k-ésimo menor elemento em um array não ordenado de forma determinística. Na aplicação, ele é usado para calcular as medianas das coordenadas X e Y, que servem como linhas divisórias para análise de densidade.

#### Complexidade

- **Complexidade de Tempo**: O(n) no pior caso
- **Complexidade de Espaço**: O(log n) devido à recursão

#### Como Funciona

1. **Divisão em Grupos**:
   - Divide o array em grupos de 5 elementos
   - Número de grupos: ⌈n/5⌉

2. **Encontrar Medianas dos Grupos**:
   - Para cada grupo de 5 elementos, encontra a mediana
   - Ordenar 5 elementos é O(1)
   - Total: O(n) para todos os grupos

3. **Mediana das Medianas**:
   - Recursivamente encontra a mediana do array de medianas
   - Se há ≤5 medianas, ordena e retorna a central
   - Caso contrário, aplica o algoritmo recursivamente: T(n/5)

4. **Particionamento**:
   - Usa a mediana das medianas como pivô
   - Particiona o array original em elementos menores e maiores que o pivô
   - Complexidade: O(n)

5. **Seleção Recursiva**:
   - Se o pivô está na posição k: retorna o pivô
   - Se k < posição do pivô: busca na partição esquerda
   - Se k > posição do pivô: busca na partição direita
   - No pior caso, elimina pelo menos 3n/10 elementos: T(7n/10)

6. **Análise da Complexidade**:
   ```
   T(n) = T(n/5) + T(7n/10) + O(n)
   T(n/5) → encontrar mediana das medianas
   T(7n/10) → pior caso da recursão
   O(n) → particionamento

   Resultado: T(n) = O(n) tempo linear
   ```

#### Análise de Densidade

Após encontrar as medianas de X e Y:

1. **Divisão em Quadrantes**:
   - Mediana X divide o mapa verticalmente
   - Mediana Y divide o mapa horizontalmente
   - Resultado: 4 quadrantes

2. **Contagem**:
   - Conta quantas missões existem em cada quadrante
   - Complexidade: O(n)

3. **Identificação**:
   - Identifica o quadrante com mais missões
   - Calcula a porcentagem de missões nessa região

## Arquitetura da Aplicação

### Estrutura de Arquivos

```
Trabalho_Dividir_Conquistar_Unb_2025_2/
├── game_introduction_planner/
│   ├── index.html        # Estrutura HTML da aplicação
│   ├── style.css         # Estilos e layout visual
│   ├── app.js            # Lógica principal e controle da UI
│   ├── algorithm.js      # Implementação do Closest Pair
│   └── median.js         # Implementação do Median of Medians
├── assets/
│   ├── empty_map.png                   # Tela inicial com mapa vazio
│   ├── quests_placed.png               # Missões colocadas no mapa
│   ├── shortest_pair_founded.png       # Resultado do Closest Pair
│   └── area_with_most_density_founded.png  # Resultado da análise de densidade
├── APRESENTACAO.md       # Documentação detalhada do projeto
└── README.md             # Este arquivo
```

### Componentes Principais

#### 1. Interface HTML (`index.html`)

Estrutura da página com:
- **Canvas**: Área de desenho 800x600px para o mapa de missões
- **Painel de Controles**: Botões para executar os algoritmos
- **Painel de Estatísticas**: Mostra contagem de missões e distância mínima
- **Painel de Passos**: Exibe o passo a passo dos algoritmos
- **Painel de Resultados**: Mostra os pares encontrados
- **Painel de Densidade**: Exibe análise de densidade

#### 2. Estilos (`style.css`)

- Design moderno com gradientes e sombras
- Layout responsivo usando CSS Grid
- Cores temáticas do jogo (roxo e azul)
- Animações suaves para feedback visual
- Painéis com scroll para conteúdo dinâmico

#### 3. Lógica Principal (`app.js`)

**Classe `QuestPlanner`**:

Responsabilidades:
- Gerenciar o estado da aplicação (missões, pares encontrados, dados de densidade)
- Manipular eventos do usuário (cliques no canvas, botões)
- Coordenar a execução dos algoritmos
- Renderizar o canvas com todas as visualizações

Métodos principais:
- `addQuest(e)`: Adiciona nova missão ao clicar no mapa
- `findClosestPairs()`: Executa o algoritmo de par mais próximo
- `findDensestSection()`: Executa análise de densidade
- `draw()`: Renderiza tudo no canvas
- `drawQuests()`: Desenha marcadores de missões
- `drawVisualizationLines()`: Desenha linhas conectando pares
- `drawDensityVisualization()`: Desenha quadrantes e medianas

#### 4. Algoritmo de Par Mais Próximo (`algorithm.js`)

**Classe `ClosestPairAlgorithm`**:

Métodos principais:
- `findClosestPair(points)`: Método público para iniciar o algoritmo
- `closestPairRecursive(pointsX, pointsY, start, end, level)`: Implementação recursiva
- `bruteForce(points, start, end)`: Caso base para ≤3 pontos
- `stripClosest(strip, d)`: Verifica pontos na faixa central
- `distance(p1, p2)`: Calcula distância euclidiana
- `addStep(description)`: Registra passos do algoritmo

Características:
- Registra cada passo da execução com callbacks
- Implementa a lógica completa de divisão e conquista
- Otimizado para visualização educacional

#### 5. Algoritmo de Mediana das Medianas (`median.js`)

**Classe `MedianOfMedians`**:

Métodos principais:
- `findMedian(arr)`: Método público para encontrar mediana
- `medianOfMedians(arr, left, right, k, level)`: Implementação recursiva
- `partition(arr, left, right, pivotIndex)`: Particiona array
- `findMedianOfSmallArray(arr, left, right)`: Caso base para ≤5 elementos

**Classe `DensityAnalyzer`**:

Métodos principais:
- `findDensestSection(points, width, height)`: Análise completa de densidade
- `findMedianCoordinates(points)`: Encontra medianas X e Y
- `divideIntoQuadrants(points, medianX, medianY, width, height)`: Cria quadrantes
- `countQuestsInQuadrants(points, quadrants)`: Conta missões por quadrante

## Como Executar

### Pré-requisitos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Nenhuma instalação necessária - aplicação puramente frontend

### Instruções

1. Clone este repositório:

```bash
git clone <url-do-repositorio>
cd Trabalho_Dividir_Conquistar_Unb_2025_2
```

2. Abra o arquivo HTML:

```bash
cd game_introduction_planner
# No macOS:
open index.html
# No Linux:
xdg-open index.html
# No Windows:
start index.html
```

Ou simplesmente navegue até o diretório `game_introduction_planner` e clique duas vezes em `index.html`.

3. A aplicação será aberta em seu navegador padrão.

## Uso da Aplicação

### Passo a Passo

1. **Adicionar Missões**:
   - Clique em qualquer lugar do mapa (canvas) para adicionar uma missão
   - Cada missão aparece como um círculo numerado
   - As coordenadas são exibidas abaixo de cada missão
   - Adicione pelo menos 2 missões para usar os algoritmos

2. **Encontrar Pares Mais Próximos**:
   - Clique no botão "🔍 Find Closest Pairs"
   - O algoritmo executa e mostra cada passo no painel
   - As missões mais próximas são destacadas em verde
   - Uma linha amarela conecta o par encontrado
   - A distância é exibida no meio da linha
   - O resultado detalhado aparece no painel de resultados

3. **Analisar Densidade**:
   - Clique no botão "📍 Find Densest Section"
   - O algoritmo calcula as medianas de X e Y
   - O mapa é dividido em 4 quadrantes coloridos
   - Linhas vermelhas tracejadas mostram as medianas
   - O quadrante mais denso tem borda verde brilhante
   - Cada quadrante mostra sua contagem de missões
   - Detalhes aparecem no painel de densidade

4. **Resetar Visualização**:
   - Clique em "↺ Reset Visualization" para limpar apenas os resultados
   - As missões permanecem no mapa
   - Útil para testar diferentes algoritmos na mesma configuração

5. **Limpar Mapa**:
   - Clique em "🗑️ Clear Map" para remover tudo
   - Remove todas as missões e resultados
   - Reinicia a aplicação do zero

### Dicas de Uso

- **Teste com Diferentes Configurações**:
  - Missões agrupadas: Teste como o algoritmo lida com clusters
  - Missões espalhadas: Veja a performance em distribuição uniforme
  - Missões em linha: Observe o comportamento em casos especiais

- **Observe os Passos**:
  - O painel de passos mostra a execução detalhada
  - Use indentação para entender níveis de recursão
  - Observe como o algoritmo divide e conquista

- **Análise Combinada**:
  - Execute ambos os algoritmos na mesma configuração
  - Compare resultados e visualizações
  - Entenda a relação entre proximidade e densidade

## Vídeo Demonstrativo

🎥 [Assista ao vídeo demonstrativo do projeto](https://youtu.be/lR9aEDtA6lU)

## Screenshots da Aplicação

### Mapa Vazio

Interface inicial com canvas vazio e grade de referência.

<a href="assets/empty_map.png"><img src="assets/empty_map.png" alt="Mapa Vazio" height="300"></a>

### Missões Colocadas

Missões adicionadas no mapa através de cliques.

<a href="assets/quests_placed.png"><img src="assets/quests_placed.png" alt="Missões Colocadas" height="300"></a>

### Par Mais Próximo Encontrado

Resultado do algoritmo Closest Pair com visualização do par encontrado.

<a href="assets/shortest_pair_founded.png"><img src="assets/shortest_pair_founded.png" alt="Par Mais Próximo" height="300"></a>

### Área com Maior Densidade

Resultado da análise de densidade mostrando quadrantes e região mais densa.

<a href="assets/area_with_most_density_founded.png"><img src="assets/area_with_most_density_founded.png" alt="Área Mais Densa" height="300"></a>

## Aplicações Práticas

### Em Desenvolvimento de Jogos

1. **Balanceamento de Missões**:
   - Evitar que missões sejam introduzidas muito próximas
   - Garantir distribuição equilibrada pelo mapa
   - Identificar áreas sobrecarregadas

2. **Geração Procedural**:
   - Criar mapas com distribuição otimizada
   - Ajustar densidade baseada em regiões
   - Validar qualidade da geração

3. **Level Design**:
   - Planejar progressão do jogador
   - Organizar introdução de conteúdo
   - Otimizar experiência do usuário

### Além de Jogos

1. **Análise Geoespacial**:
   - Encontrar locais mais próximos (lojas, hospitais)
   - Análise de densidade populacional
   - Planejamento urbano

2. **Computação Gráfica**:
   - Detecção de colisões
   - Agrupamento de objetos
   - Otimização de renderização

3. **Machine Learning**:
   - Clustering de dados
   - Detecção de outliers
   - Análise de distribuição de features

4. **Redes e Telecomunicações**:
   - Posicionamento de antenas
   - Otimização de roteamento
   - Análise de cobertura

## Conceitos de Ciência da Computação

### Paradigma Divisão e Conquista

Ambos os algoritmos exemplificam este paradigma fundamental:

1. **Dividir**: Quebrar problema em subproblemas menores
2. **Conquistar**: Resolver subproblemas recursivamente
3. **Combinar**: Unir soluções dos subproblemas

### Análise de Complexidade

**Closest Pair**:
- Melhor caso: O(n log n)
- Caso médio: O(n log n)
- Pior caso: O(n log n)
- Espaço: O(n)

**Median of Medians**:
- Melhor caso: O(n)
- Caso médio: O(n)
- Pior caso: O(n) garantido
- Espaço: O(log n)

### Trade-offs

**Closest Pair vs Força Bruta**:
- Força bruta: O(n²) tempo, O(1) espaço, simples
- Divide & Conquer: O(n log n) tempo, O(n) espaço, complexo
- Vale a pena para n > 100

**Median of Medians vs Quickselect**:
- Quickselect: O(n) médio, O(n²) pior caso
- Median of Medians: O(n) garantido, constante maior
- Median of Medians mais confiável para casos críticos

## Aspectos Educacionais

Este projeto serve como ferramenta educacional para:

- Compreensão visual do paradigma Divisão e Conquista
- Demonstração de algoritmos geométricos eficientes
- Aplicação prática de análise de complexidade
- Uso de estruturas de dados geométricas
- Visualização de níveis de recursão
- Integração entre teoria e prática
- Análise de trade-offs algorítmicos

## Linguagens Utilizadas

- **JavaScript** - Implementação dos algoritmos e lógica da aplicação
- **HTML** - Estrutura da interface
- **CSS** - Estilos e design visual

## Referências

- [Closest Pair of Points - Wikipedia](https://en.wikipedia.org/wiki/Closest_pair_of_points_problem)
- [Median of Medians - Wikipedia](https://en.wikipedia.org/wiki/Median_of_medians)
- [Canvas API - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- Material de aula - Universidade de Brasília

---

**Desenvolvido para a disciplina de Projeto de Algoritmos - Universidade de Brasília (UnB) - 2025/2**
