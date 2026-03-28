import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";

import { loadProgress } from "../utils/progression";

type Progress = {
  xp: number;
  level: number;
  streak?: number;
};

export default function Home() {
  const router = useRouter();
  const [progress, setProgress] = useState<Progress>({
    xp: 0,
    level: 1
  });

  useEffect(() => {
    loadProgress().then((data: Progress) => {
      if (data) setProgress(data);
    });
  }, []);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#f7f9fb",
        justifyContent: "center",
        padding: 20
      }}
    >
      <Text
        style={{
          fontSize: 32,
          fontWeight: "bold",
          color: "#2c3e50"
        }}
      >
        Easy German
      </Text>

      <Text style={{ color: "#7f8c8d", marginBottom: 30 }}>
        Apprends les déclinaisons en Allemand facilement.
      </Text>

      {/* Carte */}
      <View
        style={{
          backgroundColor: "#fff",
          padding: 20,
          borderRadius: 20,
          elevation: 3
        }}
      >
        <Text style={{ fontSize: 18 }}>
          Niveau {progress.level}
        </Text>

        <Text style={{ color: "#95a5a6" }}>
          XP : {progress.xp}
        </Text>

        <Pressable
          onPress={() => router.push("/exercise")}
          style={{
            backgroundColor: "#6c8cff",
            padding: 15,
            borderRadius: 12,
            marginTop: 20
          }}
        >
          <Text style={{ color: "#fff", textAlign: "center" }}>
            Commencer
          </Text>
        </Pressable>
      </View>
    </View>
  );
}