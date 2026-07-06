import { View, Text } from "react-native";
import { C } from "../constants/colors";

export function InputRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={{ fontSize: 12, fontWeight: "600", color: C.text, marginBottom: 6 }}>
        {label}
      </Text>
      {children}
    </View>
  );
}
