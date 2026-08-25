# 🥷 Quiz App - João Victor Marcondes

> **Status do Projeto**: Concluído ✔️  
> **Desenvolvedor**: João Victor Marcondes  
> **Repositório**: [github.com/JvictorMarcon/quiz_app](https://github.com/JvictorMarcon/quiz_app.git)  
> **Curso**: Desenvolvimento Mobile com React Native - SENAI 2025 (4º Semestre)  
> **Professor Orientador**: Prof. Rafael Ribas

---

### 📋 Tabela de Conteúdos
- [Descrição do Projeto](#-descrição-do-projeto)
- [Funcionalidades](#-funcionalidades)
- [Funcionalidades Adicionais (Desafios)](#-funcionalidades-adicionais-desafios)
- [Tecnologias Utilizadas](#️-tecnologias-utilizadas)
- [Como Rodar o Projeto Localmente](#️-como-rodar-o-projeto-localmente)
- [Estrutura de Arquivos](#-estrutura-de-arquivos)
- [Autor](#-autor)

---

### 📖 Descrição do Projeto
<p align="center">
  O <b>Quiz App Ninja</b> é uma aplicação mobile moderna e interativa desenvolvida em <b>React Native</b> com <b>Expo</b> e <b>TypeScript</b> por João Victor Marcondes. O jogo desafia os conhecimentos do usuário sobre o universo de Naruto com 20 perguntas dinâmicas, contagem regressiva por questão, sistema de vidas, animações nativas fluidas, efeitos sonoros originais de jutsus e vibração tátil!
</p>

---

### 🚀 Funcionalidades

- **🔀 Quiz 100% Dinâmico & Aleatório**: A cada nova partida, tanto a ordem das perguntas quanto as posições das alternativas (A, B, C, D) são embaralhadas aleatoriamente.
- **⏱️ Cronômetro Regressivo**: 15 segundos por pergunta com indicador visual de progresso e sinal de alerta nos últimos 5 segundos.
- **❤️ Sistema de 3 Vidas**: O jogador inicia com 3 vidas. Caso erre a pergunta ou o tempo esgote, 1 vida é perdida. O jogo entra em **Game Over** se as 3 vidas acabarem.
- **🎭 Animações Nativas (`Animated` API)**:
  - Transições suaves de transparência e deslize vertical (Fade-in + Slide-up) ao carregar novas perguntas.
  - Efeito de tremor (Shake) no card quando o jogador toma dano/erra uma questão.
  - Pulso em escala no relógio durante a contagem crítica.
- **🔊 Sons Originais & Vibração (Haptics)**:
  - Efeitos sonoros de ataques icônicos de Naruto (Chidori, Rasengan, Katon, Kirin, etc.).
  - Vibração tátil diferenciada para acertos e erros.
- **🏆 Patente Ninja & Pontuação**: Classificação final variando entre **Hokage Lendário**, **Jounin de Elite**, **Chunin Promissor** e **Estudante da Academia**.
- **💡 Sabedoria Ninja**: Exibição de explicações didáticas sobre a resposta correta após cada escolha.

---

### ✨ Funcionalidades Adicionais (Desafios)

#### 1. Cronômetro por Pergunta
* **Como funciona**: Implementado através do hook `useEffect` e `setInterval`. Quando o tempo chega a zero, a questão é marcada como estourada, trava as opções e desconta 1 vida do jogador.

#### 2. Embaralhamento com Algoritmo Fisher-Yates
* **Como funciona**: Criada a função `shuffleArray` em `utils/shuffle.ts` para garantir que o quiz nunca se repita, mantendo a resposta correta sincronizada por comparação de strings.

#### 3. Sistema de Vidas com Game Over
* **Como funciona**: Controle de estado `lives` (iniciando em 3). Se zerar, o fluxo navega diretamente para a tela final de resultados com tema de Game Over (`💔`).

#### 4. Animações Nativas sem Bibliotecas Externas
* **Como funciona**: Utilização direta do `Animated.parallel` e `Animated.sequence` com `useNativeDriver: true` para obter performance nativa de 60 FPS nos dispositivos.

---

### 🛠️ Tecnologias Utilizadas

- **[React Native](https://reactnative.dev/)** `v0.81.5`
- **[Expo Framework](https://expo.dev/)** `v54.0.35`
- **[TypeScript](https://www.typescriptlang.org/)** `v5.9.2`
- **[Expo AV](https://docs.expo.dev/versions/latest/sdk/av/)** (Efeitos Sonoros)
- **[Expo Haptics](https://docs.expo.dev/versions/latest/sdk/haptics/)** (Feedback Tátil/Vibração)

---

### ⚙️ Como Rodar o Projeto Localmente

```bash
# 1. Clone o repositório
$ git clone https://github.com/JvictorMarcon/quiz_app.git

# 2. Navegue até o diretório do projeto
$ cd quiz_app

# 3. Instale as dependências
$ npm install

# 4. Inicie o servidor de desenvolvimento Expo
$ npx expo start
```

> **Dica**: No terminal do Expo, pressione `w` para abrir no navegador web, ou leia o QR Code usando o aplicativo **Expo Go** no seu smartphone Android/iOS.

---

### 📂 Estrutura de Arquivos

```text
quiz_app/
├── assets/
│   └── sounds/        # Arquivos WAV dos efeitos sonoros de ataques
├── components/
│   ├── StartScreen.tsx # Tela inicial com regras do jogo
│   ├── QuizScreen.tsx  # Tela principal do quiz (Cronômetro, Vidas e Animações)
│   └── ScoreScreen.tsx # Tela final com pontuação, patente e Game Over
├── utils/
│   ├── shuffle.ts      # Algoritmo de embaralhamento Fisher-Yates
│   └── audioHelper.ts  # Gerenciador de efeitos sonoros com Expo AV
├── questions.json      # Banco de dados com 20 perguntas e explicações
├── app/
│   └── index.tsx       # Ponto de entrada do Expo Router
└── README.md           # Documentação completa do projeto
```

---

### 👨‍💻 Autor

Desenvolvido por **João Victor Marcondes**.

- **Repositório GitHub**: [https://github.com/JvictorMarcon/quiz_app.git](https://github.com/JvictorMarcon/quiz_app.git)
- **Orientador**: Prof. Rafael Ribas  
- **Instituição**: SENAI DS 2025 (4º Semestre)  
