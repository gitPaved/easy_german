import AsyncStorage from "@react-native-async-storage/async-storage";

export type Progress = {
  xp: number;
  level: number;
  streak: number;
};

const DEFAULT_PROGRESS: Progress = {
  xp: 0,
  level: 1,
  streak: 0,
};

export async function loadProgress(): Promise<Progress> {
  const data = await AsyncStorage.getItem("progress");
  return data ? (JSON.parse(data) as Progress) : DEFAULT_PROGRESS;
}

export async function saveProgress(progress: Progress): Promise<void> {
  await AsyncStorage.setItem("progress", JSON.stringify(progress));
}

export function updateProgress(
  progress: Progress,
  isCorrect: boolean
): Progress {
  let updatedProgress: Progress = { ...progress };

  if (isCorrect) {
    updatedProgress.xp += 10;
    updatedProgress.streak += 1;
  } else {
    updatedProgress.streak = 0;
  }

  // Level up
  if (updatedProgress.xp >= updatedProgress.level * 50) {
    updatedProgress.level += 1;
  }

  return updatedProgress;
}