import { View } from "react-native";
import { C } from "../constants/colors";

export function StepBar({ step }: { step: 1 | 2 }) {
  return (
    <View style={{ flexDirection: "row", gap: 6, marginVertical: 12 }}>
      <View style={{ flex: 1, height: 4, borderRadius: 4, backgroundColor: step >= 1 ? C.orange : "#E2E8F0" }} />
      <View style={{ flex: 1, height: 4, borderRadius: 4, backgroundColor: step >= 2 ? C.orange : "#E2E8F0" }} />
    </View>
  );
}
