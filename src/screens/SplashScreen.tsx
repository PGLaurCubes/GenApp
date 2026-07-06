import { View, Text } from "react-native";
import { C } from "../constants/colors";
import { PiliLogo } from "../components/PiliLogo";
import { PrimaryBtn } from "../components/PrimaryBtn";

export function SplashScreen({ onStart }: { onStart: () => void }) {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center",
      backgroundColor: C.white, gap: 36, paddingHorizontal: 32 }}>
      <View style={{ alignItems: "center", gap: 14 }}>
        <PiliLogo size={90} />
        <View style={{ alignItems: "center" }}>
          <Text style={{ fontSize: 24, fontWeight: "700", color: C.teal, letterSpacing: -0.3 }}>
            Pili App
          </Text>
          <Text style={{ fontSize: 11, color: C.muted, letterSpacing: 1, textTransform: "uppercase", marginTop: 5 }}>
            Piliin ang mas madaling serbisyo
          </Text>
        </View>
      </View>
      <View style={{ width: "100%" }}>
        <PrimaryBtn label="Start" onPress={onStart} />
      </View>
    </View>
  );
}
