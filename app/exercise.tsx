/*import { useEffect, useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

import { generateExercise } from "../services/exerciseGenerator";
import { checkAnswer } from "../utils/grammarEngine";

import ProgressBar from "../utils/ProgressBar";
import {
  loadProgress,
  saveProgress,
  updateProgress
} from "../utils/progression";

type Question = {
  adjective: string;
  noun: string;
  gender: string;
  determiner: string | null;
  caseType: string;
};

type Feedback = {
  correct: boolean;
  expected: string;
  declension: string;
};

type Progress = {
  xp: number;
  level: number;
  streak: number;
};

export default function Exercise() {
  const [question, setQuestion] = useState<Question>(
    generateExercise()
  );
  const [answer, setAnswer] = useState<string>("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [progress, setProgress] = useState<Progress>({
    xp: 0,
    level: 1,
    streak: 0
  });

  useEffect(() => {
    loadProgress().then((data: Progress) => {
      if (data) setProgress(data);
    });
  }, []);

  async function handleSubmit() {
    const result = checkAnswer({
      ...question,
      userAnswer: answer.trim()
    });

    let updated = updateProgress({ ...progress }, result.correct);

    setProgress(updated);
    await saveProgress(updated);

    setFeedback(result);
  }

  function nextQuestion() {
    setQuestion(generateExercise());
    setAnswer("");
    setFeedback(null);
  }

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#f7f9fb",
        padding: 20
      }}
    >
      
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>
        Niveau {progress.level}
      </Text>

      <ProgressBar xp={progress.xp} level={progress.level} />

      <Text>🔥 Streak : {progress.streak}</Text>

      
      <View
        style={{
          backgroundColor: "#fff",
          padding: 25,
          borderRadius: 20,
          marginTop: 20
        }}
      >
        <Text style={{ color: "#7f8c8d" }}>
          Complète la phrase :
        </Text>

        <Text
          style={{
            fontSize: 28,
            fontWeight: "bold",
            marginVertical: 20
          }}
        >
          {question.determiner || ""} ___ {question.noun}
        </Text>

        <TextInput
          value={answer}
          onChangeText={setAnswer}
          placeholder="Ex: guten"
          style={{
            borderWidth: 1,
            borderColor: "#ddd",
            padding: 12,
            borderRadius: 10
          }}
        />

        <Pressable
          onPress={handleSubmit}
          style={{
            backgroundColor: "#6c8cff",
            padding: 15,
            borderRadius: 12,
            marginTop: 20
          }}
        >
          <Text style={{ color: "#fff", textAlign: "center" }}>
            Valider
          </Text>
        </Pressable>
      </View>

      
      {feedback && (
        <View
          style={{
            marginTop: 20,
            padding: 20,
            borderRadius: 15,
            backgroundColor: feedback.correct ? "#eafaf1" : "#fdecea"
          }}
        >
          <Text style={{ fontWeight: "bold" }}>
            {feedback.correct ? "✅ Correct !" : "❌ Incorrect"}
          </Text>

          <Text>Bonne réponse : {feedback.expected}</Text>

          <Pressable onPress={nextQuestion}>
            <Text
              style={{
                marginTop: 10,
                color: "#6c8cff",
                fontWeight: "600"
              }}
            >
              Continuer →
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}*/

import { useEffect, useState } from "react";
import { Text, TextInput, View } from "react-native";

import Animated, {
  FadeIn,
  FadeOut,
  SlideInRight
} from "react-native-reanimated";

import { generateExercise } from "../services/exerciseGenerator";
import { checkAnswer } from "../utils/grammarEngine";

import AnimatedButton from "../src/components/AnimatedButton";
import ProgressBar from "../utils/ProgressBar";

import {
  loadProgress,
  saveProgress,
  updateProgress
} from "../utils/progression";

export default function Exercise() {
  const [question, setQuestion] = useState(generateExercise());
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<any>(null);
  const [progress, setProgress] = useState({
    xp: 0,
    level: 1,
    streak: 0
  });

  useEffect(() => {
    loadProgress().then(setProgress);
  }, []);

  async function handleSubmit() {
    const result = checkAnswer({
      ...question,
      userAnswer: answer.trim()
    });

    let updated = updateProgress({ ...progress }, result.correct);

    setProgress(updated);
    await saveProgress(updated);

    setFeedback(result);
  }

  function nextQuestion() {
    setQuestion(generateExercise());
    setAnswer("");
    setFeedback(null);
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#f7f9fb", padding: 20 }}>
      {/* HEADER */}
      <Text style={{ fontWeight: "bold" }}>
        Niveau {progress.level}
      </Text>

      <ProgressBar xp={progress.xp} level={progress.level} />
      <Text>🔥 {progress.streak}</Text>

      {/* QUESTION ANIMÉE */}
      <Animated.View
        entering={SlideInRight}
        style={{
          backgroundColor: "#fff",
          padding: 25,
          borderRadius: 20,
          marginTop: 20
        }}
      >
        <Text style={{ color: "#7f8c8d" }}>
          Complète :
        </Text>

        <Text
          style={{
            fontSize: 28,
            fontWeight: "bold",
            marginVertical: 20
          }}
        >
          {question.determiner || ""} ___ {question.noun}
        </Text>

        <TextInput
          value={answer}
          onChangeText={setAnswer}
          placeholder="Ex: guten"
          style={{
            borderWidth: 1,
            borderColor: "#ddd",
            padding: 12,
            borderRadius: 10
          }}
        />

        <AnimatedButton title="Valider" onPress={handleSubmit} />
      </Animated.View>

      {/* FEEDBACK ANIMÉ */}
      {feedback && (
        <Animated.View
          entering={FadeIn}
          exiting={FadeOut}
          style={{
            marginTop: 20,
            padding: 20,
            borderRadius: 15,
            backgroundColor: feedback.correct
              ? "#eafaf1"
              : "#fdecea"
          }}
        >
          <Text style={{ fontWeight: "bold" }}>
            {feedback.correct ? "✅ Correct !" : "❌ Incorrect"}
          </Text>

          <Text>Réponse : {feedback.expected}</Text>

          <AnimatedButton title="Continuer" onPress={nextQuestion} />
        </Animated.View>
      )}
    </View>
  );
}