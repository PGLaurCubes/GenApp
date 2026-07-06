import { useEffect, useRef } from "react";
import { View, Text, Animated } from "react-native";
import { C } from "../constants/colors";
import { PiliLogo } from "../components/PiliLogo";

export function AnimatingScreen({ onDone }: { onDone: () => void }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.86)).current;

  useEffect(() => {
    // Fade in
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 650, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, friction: 8 }),
    ]).start();

    // Fade out after hold
    const t = setTimeout(() => {
      Animated.parallel([
        Animated.timing(opacity, { toValue: 0, duration: 720, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 0.86, duration: 720, useNativeDriver: true }),
      ]).start(() => onDone());
    }, 1500);

    return () => clearTimeout(t);
  }, []);

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: C.white }}>
      <Animated.View style={{ opacity, transform: [{ scale }], alignItems: "center", gap: 14 }}>
        <PiliLogo size={108} />
        <Text style={{ fontSize: 24, fontWeight: "700", color: C.teal }}>Pili App</Text>
      </Animated.View>
    </View>
  );
}
