import React from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";

interface ScoreScreenProps {
  score: number;
  totalQuestions: number;
  lives: number;
  isGameOver?: boolean;
  onRestart: () => void;
}

export default function ScoreScreen({
  score,
  totalQuestions,
  lives,
  isGameOver = false,
  onRestart,
}: ScoreScreenProps) {
  const percentage = Math.round((score / totalQuestions) * 100);

  // Determinar a Patente Ninja com base no resultado e vidas
  const getRankInfo = () => {
    if (isGameOver) {
      return {
        badge: "💔",
        title: "GAME OVER!",
        color: "#F44336",
        description:
          "Suas 3 vidas foram esgotadas! Um verdadeiro shinobi aprende com os fracassos. Recupere suas energias e tente novamente!",
      };
    }

    if (percentage === 100) {
      return {
        badge: "🥇",
        title: "Hokage Lendário!",
        color: "#ffcc00",
        description:
          "Incrível! Você dominou todos os conhecimentos ninjas com perfeição sem perder o foco!",
      };
    } else if (percentage >= 80) {
      return {
        badge: "🥈",
        title: "Jounin de Elite!",
        color: "#4CAF50",
        description:
          "Excelente desempenho! Suas habilidades e percepção ninja estão em nível de mestre.",
      };
    } else if (percentage >= 50) {
      return {
        badge: "🥉",
        title: "Chunin Promissor!",
        color: "#2196F3",
        description:
          "Bom trabalho! Você tem um bom conhecimento sobre o mundo shinobi, mas pode treinar ainda mais.",
      };
    } else {
      return {
        badge: "📜",
        title: "Estudante da Academia Ninja",
        color: "#ff6700",
        description:
          "Não desanime! Volte para a academia, estude a história dos ninjas e tente novamente!",
      };
    }
  };

  const rank = getRankInfo();

  const renderHearts = () => {
    const hearts = [];
    for (let i = 0; i < 3; i++) {
      hearts.push(i < lives ? "❤️" : "💔");
    }
    return hearts.join(" ");
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.badge}>{rank.badge}</Text>
        <Text style={styles.headerTitle}>
          {isGameOver ? "FIM DE JOGO" : "QUIZ CONCLUÍDO!"}
        </Text>

        <View style={[styles.rankBadge, { borderColor: rank.color }]}>
          <Text style={[styles.rankTitle, { color: rank.color }]}>
            {rank.title}
          </Text>
        </View>

        {/* Exibição de Vidas Restantes */}
        <View style={styles.livesBox}>
          <Text style={styles.livesLabel}>Vidas Restantes:</Text>
          <Text style={styles.livesHearts}>{renderHearts()}</Text>
        </View>

        <View style={styles.scoreBox}>
          <Text style={styles.scoreNumber}>
            {score} <Text style={styles.scoreTotal}>/ {totalQuestions}</Text>
          </Text>
          <Text style={styles.percentageText}>{percentage}% de Acertos</Text>
        </View>

        <Text style={styles.description}>{rank.description}</Text>

        <View style={styles.statsRow}>
          <View style={[styles.statBox, { borderColor: "#4CAF50" }]}>
            <Text style={styles.statLabel}>Acertos</Text>
            <Text style={[styles.statValue, { color: "#4CAF50" }]}>
              {score}
            </Text>
          </View>
          <View style={[styles.statBox, { borderColor: "#F44336" }]}>
            <Text style={styles.statLabel}>Erros / Temps</Text>
            <Text style={[styles.statValue, { color: "#F44336" }]}>
              {3 - lives + (totalQuestions - score - (3 - lives))}
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.restartButton} onPress={onRestart}>
          <Text style={styles.restartButtonText}>🔄 Tentar Novamente</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a1a1a",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#2e2e2e",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#ffcc00",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 10,
  },
  badge: {
    fontSize: 54,
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#ffffff",
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  rankBadge: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 2,
    marginBottom: 14,
    backgroundColor: "#1a1a1a",
  },
  rankTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
  livesBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 14,
    backgroundColor: "#1a1a1a",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#444444",
  },
  livesLabel: {
    color: "#aaaaaa",
    fontSize: 14,
    fontWeight: "600",
  },
  livesHearts: {
    fontSize: 18,
  },
  scoreBox: {
    alignItems: "center",
    marginBottom: 16,
    backgroundColor: "#1a1a1a",
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 16,
    width: "100%",
    borderWidth: 1,
    borderColor: "#444444",
  },
  scoreNumber: {
    fontSize: 38,
    fontWeight: "bold",
    color: "#ffcc00",
  },
  scoreTotal: {
    fontSize: 24,
    color: "#aaaaaa",
  },
  percentageText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#ffffff",
    marginTop: 4,
  },
  description: {
    fontSize: 15,
    color: "#cccccc",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 24,
    gap: 12,
  },
  statBox: {
    flex: 1,
    backgroundColor: "#1a1a1a",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 2,
  },
  statLabel: {
    color: "#aaaaaa",
    fontSize: 13,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 22,
    fontWeight: "bold",
  },
  restartButton: {
    backgroundColor: "#ffcc00",
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    width: "100%",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#000000",
  },
  restartButtonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1a1a1a",
  },
});
