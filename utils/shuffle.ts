export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

/**
 * Função utilitária baseada no algoritmo Fisher-Yates para embaralhar arrays de forma aleatória.
 * Não altera o array original, retornando uma nova cópia embaralhada.
 */
export function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

/**
 * Prepara o quiz embaralhando tanto a ordem das perguntas quanto a ordem das alternativas (opções) de cada pergunta.
 */
export function prepareQuizQuestions(questions: Question[]): Question[] {
  // 1. Embaralha a lista principal de perguntas
  const shuffledQuestions = shuffleArray(questions);

  // 2. Para cada pergunta, embaralha as suas alternativas A, B, C, D
  return shuffledQuestions.map((item) => ({
    ...item,
    options: shuffleArray(item.options),
  }));
}
