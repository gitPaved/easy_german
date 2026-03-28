import { Pressable, Text } from "react-native";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring
} from "react-native-reanimated";

type Props = {
  title: string;
  onPress: () => void;
};

export default function AnimatedButton({ title, onPress }: Props) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  return (
    <Pressable
      onPressIn={() => (scale.value = withSpring(0.95))}
      onPressOut={() => (scale.value = withSpring(1))}
      onPress={onPress}
    >
      <Animated.View
        style={[
          {
            backgroundColor: "#6c8cff",
            padding: 15,
            borderRadius: 12
          },
          animatedStyle
        ]}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>
          {title}
        </Text>
      </Animated.View>
    </Pressable>
  );
}