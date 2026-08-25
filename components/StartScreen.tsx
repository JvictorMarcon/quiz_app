import React from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";

interface StartScreenProps {
  onStart: () => void;
  totalQuestions: number;
}

export default function StartScreen({ onStart, totalQuestions }: StartScreenProps) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.icon}>🥷</Text>
        <Text style={styles.title}>QUIZ NINJA</Text>
        <Text style={styles.subtitle}>UNIVERSO NARUTO</Text>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>📋 Regras do Desafio Shinobi:</Text>

          <View style={styles.infoRow}>
            <Text style={styles.infoBullet}>•</Text>
            <Text style={styles.infoText}>
              <Text style={styles.highlight}>{totalQuestions} Perguntas</Text> sobre o mundo Shinobi com ordem aleatória.
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoBullet}>•</Text>
            <Text style={styles.infoText}>
              ⏱️ <Text style={styles.highlight}>15 Segundos</Text> por pergunta para testar seus reflexos ninja.
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoBullet}>•</Text>
            <Text style={styles.infoText}>
              ❤️ <Text style={styles.highlight}>Sistema de 3 Vidas</Text>: errou ou estourou o tempo, perde 1 vida!
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoBullet}>•</Text>
            <Text style={styles.infoText}>
              🔀 <Text style={styles.highlight}>Alternativas Embaralhadas</Text> a cada partida.
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.startButton} onPress={onStart} activeOpacity={0.8}>
          <Text style={styles.startButtonText}>▶️ INICIAR DESAFIO</Text>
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
    borderColor: "#ff6700",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 10,
  },
  icon: {
    fontSize: 58,
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#ffcc00",
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#ff6700",
    letterSpacing: 1.5,
    marginBottom: 24,
  },
  infoCard: {
    backgroundColor: "#1a1a1a",
    borderRadius: 14,
    padding: 18,
    width: "100%",
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#444444",
  },
  infoTitle: {
    color: "#ffcc00",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 10,
  },
  infoBullet: {
    color: "#ff6700",
    fontSize: 18,
    fontWeight: "bold",
    marginRight: 8,
  },
  infoText: {
    color: "#dddddd",
    fontSize: 14,
    lineHeight: 20,
    flex: 1,
  },
  highlight: {
    color: "#ffffff",
    fontWeight: "bold",
  },
  startButton: {
    backgroundColor: "#ffcc00",
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 14,
    width: "100%",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#000000",
  },
  startButtonText: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#1a1a1a",
    letterSpacing: 1,
  },
});
