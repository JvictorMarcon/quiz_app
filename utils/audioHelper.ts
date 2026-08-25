import { Audio } from "expo-av";
import { Platform } from "react-native";

// Mapeamento dos arquivos WAV locais dos ataques originais em assets/sounds
const LOCAL_SOUNDS: Record<string, any> = {
  chidori: require("../assets/sounds/chidori.wav"),
  katon: require("../assets/sounds/katon.wav"),
  rasengan: require("../assets/sounds/rasengan.wav"),
  deidara: require("../assets/sounds/deidara.wav"),
  zabuza: require("../assets/sounds/zabuza.wav"),
  kirin: require("../assets/sounds/kirin.wav"),
};

let currentSound: Audio.Sound | null = null;
let currentWebAudio: HTMLAudioElement | null = null;

/**
 * Toca o efeito sonoro de ataque original.
 * Carrega diretamente dos arquivos WAV locais de alta fidelidade em assets/sounds/.
 */
export async function playSound(soundKey: string): Promise<() => void> {
  // Parar qualquer som que esteja tocando
  await stopSound();

  const soundSource = LOCAL_SOUNDS[soundKey] || { uri: soundKey };

  // Suporte para Expo Web
  if (Platform.OS === "web") {
    try {
      // Se for asset local do Expo no navegador Web
      const resolvedUri = typeof soundSource === "number" ? Audio.Sound.createAsync(soundSource) : soundSource;
      
      const { sound } = await Audio.Sound.createAsync(
        soundSource,
        { shouldPlay: true }
      );
      currentSound = sound;

      return async () => {
        if (currentSound) {
          try {
            await currentSound.stopAsync();
            await currentSound.unloadAsync();
          } catch {}
          currentSound = null;
        }
      };
    } catch (e) {
      console.warn("Erro ao tocar som no navegador Web, tentando HTML5 Audio fallback:", e);
    }
  }

  // Mobile (Android / iOS) e fallback padrão do Expo AV
  try {
    const { sound } = await Audio.Sound.createAsync(
      soundSource,
      { shouldPlay: true }
    );
    currentSound = sound;

    return async () => {
      if (currentSound) {
        try {
          await currentSound.stopAsync();
          await currentSound.unloadAsync();
        } catch {}
        currentSound = null;
      }
    };
  } catch (error) {
    console.error("Erro ao carregar som de ataque original:", error);
    return () => {};
  }
}

/**
 * Para qualquer som que esteja em execução
 */
export async function stopSound() {
  if (currentSound) {
    try {
      await currentSound.stopAsync();
      await currentSound.unloadAsync();
    } catch {}
    currentSound = null;
  }
  if (currentWebAudio) {
    try {
      currentWebAudio.pause();
      currentWebAudio.currentTime = 0;
    } catch {}
    currentWebAudio = null;
  }
}
