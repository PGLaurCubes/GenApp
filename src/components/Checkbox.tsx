import { View, Text, TouchableOpacity } from "react-native";
import Svg, { Path } from "react-native-svg";
import { C } from "../constants/colors";

interface CheckboxProps {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}

export function Checkbox({ checked, onChange, label }: CheckboxProps) {
  return (
    <TouchableOpacity
      onPress={() => onChange(!checked)}
      activeOpacity={0.8}
      style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
    >
      <View
        style={{
          width: 18,
          height: 18,
          borderRadius: 5,
          borderWidth: 2,
          borderColor: checked ? C.teal : C.border,
          backgroundColor: checked ? C.teal : C.white,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {checked && (
          <Svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <Path d="M2 5l2.5 2.5L8 3" stroke="white" strokeWidth="1.8"
              strokeLinecap="round" strokeLinejoin="round" />
          </Svg>
        )}
      </View>
      <Text style={{ fontSize: 12.5, color: C.sub }}>{label}</Text>
    </TouchableOpacity>
  );
}
