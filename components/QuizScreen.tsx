import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Platform,
  Vibration,
  Animated,
} from "react-native";
import { useState, useEffect, useRef } from "react";
import * as Haptics from "expo-haptics";
import questionsData from "../questions.json";
import { prepareQuizQuestions, Question } from "../utils/shuffle";
import ScoreScreen from "./ScoreScreen";
import StartScreen from "./StartScreen";

const QUESTION_TIMEOUT = 15; // 15 segundos por pergunta

export default function QuizScreen() {
  // Estado para armazenar as perguntas embaralhadas
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isQuizStarted, setIsQuizStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isOptionsDisabled, setIsOptionsDisabled] = useState(false);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3); // Sistema de 3 vidas
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIMEOUT); // Cronômetro
  const [isTimedOut, setIsTimedOut] = useState(false);
  const [isQuizFinished, setIsQuizFinished] = useState(false);

  // Referências para Animações Nativas (Animated API)
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(25)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const timerPulseAnim = useRef(new Animated.Value(1)).current;

  // Carrega a pergunta atual do estado de perguntas embaralhadas
  const currentQuestion = questions[currentQuestionIndex];

  // Executa animações de entrada (Fade-in + Slide-up) a cada nova pergunta
  useEffect(() => {
    if (isQuizStarted && !isQuizFinished) {
      fadeAnim.setValue(0);
      slideAnim.setValue(25);

      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [currentQuestionIndex, isQuizStarted, isQuizFinished]);

  // Efeito do Cronômetro (Contagem regressiva de 15 segundos)
  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;

    if (isQuizStarted && !isQuizFinished && !selectedOption && !isTimedOut) {
      if (timeLeft > 0) {
        timer = setInterval(() => {
          setTimeLeft((prev) => prev - 1);
        }, 1000);
      } else {
        // O tempo zerou! Trata como estouro de tempo (tempo esgotado)
        handleTimeOut();
      }
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isQuizStarted, isQuizFinished, selectedOption, isTimedOut, timeLeft]);

  // Efeito de Pulso no Cronômetro quando o tempo estiver crítico (<= 5s)
  useEffect(() => {
    if (timeLeft <= 5 && timeLeft > 0 && !selectedOption && !isTimedOut) {
      Animated.sequence([
        Animated.timing(timerPulseAnim, {
          toValue: 1.15,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(timerPulseAnim, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [timeLeft]);

  // Animação de tremor (Shake) quando erra a resposta ou o tempo acaba
  const triggerShake = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 10, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 8, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -8, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 60, useNativeDriver: true }),
    ]).start();
  };

  // Função para acionar a vibração do aparelho
  const triggerVibration = (isCorrect: boolean) => {
    try {
      if (Platform.OS === "web") {
        if (typeof navigator !== "undefined" && navigator.vibrate) {
          navigator.vibrate(isCorrect ? 100 : [50, 50, 50]);
        }
      } else {
        if (isCorrect) {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        } else {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        }
      }
    } catch (error) {
      Vibration.vibrate(isCorrect ? 100 : 200);
    }
  };

  // Inicia uma nova partida com perguntas e opções embaralhadas
  const handleStartQuiz = () => {
    const shuffled = prepareQuizQuestions(questionsData);
    setQuestions(shuffled);
    setIsQuizStarted(true);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsOptionsDisabled(false);
    setScore(0);
    setLives(3);
    setTimeLeft(QUESTION_TIMEOUT);
    setIsTimedOut(false);
    setIsQuizFinished(false);
  };

  // Trata o estouro do tempo (Timeout)
  const handleTimeOut = () => {
    setIsTimedOut(true);
    setIsOptionsDisabled(true);
    triggerVibration(false);
    triggerShake();

    // Reduz uma vida por falta de tempo
    setLives((prevLives) => {
      const updatedLives = prevLives - 1;
      return updatedLives;
    });
  };

  // Trata o clique na opção pelo jogador
  const handleOptionPress = (option: string) => {
    const isCorrect = option === currentQuestion.correctAnswer;

    if (isCorrect) {
      setScore((prevScore) => prevScore + 1);
    } else {
      // Errou a opção: perde 1 vida e ativa tremor
      triggerShake();
      setLives((prevLives) => Math.max(0, prevLives - 1));
    }

    triggerVibration(isCorrect);
    setSelectedOption(option);
    setIsOptionsDisabled(true);
  };

  // Avança para a próxima pergunta ou encerra o jogo
  const handleNextQuestion = () => {
    // Se as vidas acabaram (0 vidas) ou é a última pergunta, encerra o jogo
    if (lives <= 0 || currentQuestionIndex >= questions.length - 1) {
      setIsQuizFinished(true);
    } else {
      setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
      setSelectedOption(null);
      setIsOptionsDisabled(false);
      setTimeLeft(QUESTION_TIMEOUT);
      setIsTimedOut(false);
    }
  };

  const handleRestartQuiz = () => {
    handleStartQuiz();
  };

  const getOptionStyle = (option: string) => {
    if (selectedOption || isTimedOut) {
      const isCorrect = option === currentQuestion.correctAnswer;

      if (isCorrect) {
        return styles.correctOption;
      }
      if (option === selectedOption && !isCorrect) {
        return styles.incorrectOption;
      }
    }
    return {};
  };

  const getOptionBadge = (index: number) => {
    const letters = ["A", "B", "C", "D"];
    return letters[index] || "";
  };

  const renderHearts = () => {
    const hearts = [];
    for (let i = 0; i < 3; i++) {
      hearts.push(i < lives ? "❤️" : "🖤");
    }
    return hearts.join(" ");
  };

  // Renderiza Tela de Início
  if (!isQuizStarted) {
    return (
      <StartScreen
        onStart={handleStartQuiz}
        totalQuestions={questionsData.length}
      />
    );
  }

  // Renderiza Tela de Pontuação Final
  if (isQuizFinished) {
    return (
      <ScoreScreen
        score={score}
        totalQuestions={questions.length}
        lives={lives}
        isGameOver={lives <= 0}
        onRestart={handleRestartQuiz}
      />
    );
  }

  const progressPercent = Math.round(
    ((currentQuestionIndex + 1) / questions.length) * 100
  );

  return (
    <View style={styles.outerContainer}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Cabeçalho, Cronômetro e Vidas */}
        <View style={styles.header}>
          <View style={styles.topRow}>
            <Text style={styles.progressText}>
              Pergunta {currentQuestionIndex + 1} de {questions.length}
            </Text>
            
            {/* Display de Vidas com animação Shake */}
            <Animated.View
              style={[
                styles.livesBadge,
                { transform: [{ translateX: shakeAnim }] },
              ]}
            >
              <Text style={styles.livesText}>{renderHearts()}</Text>
            </Animated.View>

            <View style={styles.scoreBadge}>
              <Text style={styles.scoreBadgeText}>Pontos: {score * 100}</Text>
            </View>
          </View>

          {/* Cronômetro Regressivo com Pulso Nativo */}
          <View style={styles.timerRow}>
            <Animated.View
              style={[
                styles.timerBadge,
                timeLeft <= 5 ? styles.timerWarning : null,
                { transform: [{ scale: timerPulseAnim }] },
              ]}
            >
              <Text
                style={[
                  styles.timerText,
                  timeLeft <= 5 ? styles.timerWarningText : null,
                ]}
              >
                ⏱️ {timeLeft}s
              </Text>
            </Animated.View>

            <View style={styles.progressBarBackground}>
              <View
                style={[
                  styles.progressBarFill,
                  {
                    width: `${(timeLeft / QUESTION_TIMEOUT) * 100}%`,
                    backgroundColor: timeLeft <= 5 ? "#F44336" : "#ff6700",
                  },
                ]}
              />
            </View>
          </View>
        </View>

        {/* Card Animado da Pergunta */}
        {currentQuestion && (
          <Animated.View
            style={[
              styles.questionContainer,
              {
                opacity: fadeAnim,
                transform: [
                  { translateY: slideAnim },
                  { translateX: shakeAnim },
                ],
              },
            ]}
          >
            <Text style={styles.questionText}>{currentQuestion.question}</Text>
          </Animated.View>
        )}

        {/* Alerta de Tempo Esgotado */}
        {isTimedOut && (
          <View style={styles.timeoutAlertBox}>
            <Text style={styles.timeoutAlertText}>
              ⏰ TEMPO ESGOTADO! Você perdeu 1 vida.
            </Text>
          </View>
        )}

        {/* Opções de Resposta Animadas */}
        {currentQuestion && (
          <Animated.View
            style={[
              styles.optionsContainer,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            {currentQuestion.options.map((option, index) => (
              <TouchableOpacity
                key={option}
                style={[styles.option, getOptionStyle(option)]}
                onPress={() => handleOptionPress(option)}
                disabled={isOptionsDisabled}
                activeOpacity={0.7}
              >
                <View style={styles.optionLetterBadge}>
                  <Text style={styles.optionLetterText}>
                    {getOptionBadge(index)}
                  </Text>
                </View>
                <Text style={styles.optionText}>{option}</Text>
              </TouchableOpacity>
            ))}
          </Animated.View>
        )}

        {/* Explicação Didática após responder ou esgotar tempo */}
        {(selectedOption || isTimedOut) && currentQuestion?.explanation && (
          <Animated.View style={styles.explanationBox}>
            <Text style={styles.explanationTitle}>💡 Sabedoria Ninja:</Text>
            <Text style={styles.explanationText}>
              {currentQuestion.explanation}
            </Text>
          </Animated.View>
        )}

        {/* Botão de Próxima Pergunta ou Ver Resultado */}
        {(selectedOption || isTimedOut) && (
          <TouchableOpacity
            style={[
              styles.nextButton,
              lives <= 0 ? styles.gameOverButton : null,
            ]}
            onPress={handleNextQuestion}
          >
            <Text style={styles.nextButtonText}>
              {lives <= 0
                ? "VER RESULTADO FINAL (GAME OVER) 💀"
                : currentQuestionIndex < questions.length - 1
                ? "PRÓXIMA PERGUNTA ➡️"
                : "VER RESULTADO FINAL 🏆"}
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: "#1a1a1a",
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 20,
    marginTop: 50,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  progressText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "bold",
  },
  livesBadge: {
    backgroundColor: "#2e2e2e",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ff6700",
  },
  livesText: {
    fontSize: 14,
  },
  scoreBadge: {
    backgroundColor: "#ffcc00",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 14,
  },
  scoreBadgeText: {
    color: "#1a1a1a",
    fontWeight: "bold",
    fontSize: 13,
  },
  timerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  timerBadge: {
    backgroundColor: "#2e2e2e",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ffcc00",
  },
  timerWarning: {
    backgroundColor: "#4c1c1c",
    borderColor: "#F44336",
  },
  timerText: {
    color: "#ffcc00",
    fontWeight: "bold",
    fontSize: 14,
  },
  timerWarningText: {
    color: "#F44336",
  },
  progressBarBackground: {
    flex: 1,
    height: 10,
    backgroundColor: "#333333",
    borderRadius: 5,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    borderRadius: 5,
  },
  questionContainer: {
    backgroundColor: "#ff6700",
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: "#000000",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
  questionText: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    color: "#ffffff",
    lineHeight: 28,
  },
  timeoutAlertBox: {
    backgroundColor: "#4c1c1c",
    padding: 12,
    borderRadius: 10,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#F44336",
    alignItems: "center",
  },
  timeoutAlertText: {
    color: "#F44336",
    fontWeight: "bold",
    fontSize: 14,
  },
  optionsContainer: {
    gap: 12,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2e2e2e",
    padding: 16,
    borderRadius: 14,
    borderWidth: 3,
    borderColor: "#ffcc00",
  },
  optionLetterBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#ffcc00",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  optionLetterText: {
    color: "#1a1a1a",
    fontWeight: "bold",
    fontSize: 16,
  },
  optionText: {
    fontSize: 17,
    color: "#ffffff",
    fontWeight: "600",
    flex: 1,
  },
  correctOption: {
    borderColor: "#4CAF50",
    backgroundColor: "#1e4620",
  },
  incorrectOption: {
    borderColor: "#F44336",
    backgroundColor: "#4c1c1c",
  },
  explanationBox: {
    backgroundColor: "#263238",
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
    borderLeftWidth: 4,
    borderLeftColor: "#00bcd4",
  },
  explanationTitle: {
    color: "#00bcd4",
    fontWeight: "bold",
    fontSize: 15,
    marginBottom: 4,
  },
  explanationText: {
    color: "#eceff1",
    fontSize: 14,
    lineHeight: 20,
  },
  nextButton: {
    backgroundColor: "#ffcc00",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 20,
    borderWidth: 3,
    borderColor: "#000000",
  },
  gameOverButton: {
    backgroundColor: "#F44336",
  },
  nextButtonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1a1a1a",
  },
});