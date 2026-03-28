import React from "react";
import { View } from "react-native";

type ProgressBarProps = {
  xp: number;
  level: number;
};

const ProgressBar: React.FC<ProgressBarProps> = ({ xp, level }) => {
  const progress = (xp % 50) / 50;

  return (
    <View
      style={{
        height: 10,
        backgroundColor: "#e0e0e0",
        borderRadius: 10,
        overflow: "hidden",
        marginBottom: 20,
      }}
    >
      <View
        style={{
          width: `${progress * 100}%`,
          backgroundColor: "#6c8cff",
          height: "100%",
        }}
      />
    </View>
  );
};

export default ProgressBar;