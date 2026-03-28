import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

export default function QuestionCard({ question, onSubmit }) {
  const [answer, setAnswer] = useState("");

  return (
    <View style={{ backgroundColor: "#fff", padding: 20, borderRadius: 20 }}>
      <Text style={{ fontSize: 22 }}>Complète :</Text>

      <Text style={{ fontSize: 26, fontWeight: "bold" }}>
        {question.determiner || ""} ___ {question.noun}
      </Text>

      <TextInput
        value={answer}
        onChangeText={setAnswer}
        placeholder="Ex: guten"
        style={{
          borderWidth: 1,
          marginTop: 20,
          padding: 10,
          borderRadius: 10
        }}
      />

      <Pressable
        onPress={() => onSubmit(answer)}
        style={{
          backgroundColor: "#58cc02",
          marginTop: 20,
          padding: 15,
          borderRadius: 10
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>
          Valider
        </Text>
      </Pressable>
    </View>
  );
}