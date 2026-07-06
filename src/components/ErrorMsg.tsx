import { View, Text } from "react-native";
import Svg, { Circle, Line } from "react-native-svg";
import { C } from "../constants/colors";

export function ErrorMsg({ msg }: { msg: string }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 4, marginTop: 6 }}>
      <Svg width="13" height="13" viewBox="0 0 24 24" fill="none"
        stroke={C.danger} strokeWidth="2.5" strokeLinecap="round">
        <Circle cx="12" cy="12" r="10" />
        <Line x1="12" y1="8" x2="12" y2="12" />
        <Line x1="12" y1="16" x2="12.01" y2="16" />
      </Svg>
      <Text style={{ fontSize: 11.5, color: C.danger, flex: 1 }}>{msg}</Text>
    </View>
  );
}
