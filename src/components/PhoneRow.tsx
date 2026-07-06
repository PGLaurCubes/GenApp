import { View, Text, TextInput } from "react-native";
import { C } from "../constants/colors";

interface PhoneRowProps {
  value: string;
  onChange: (v: string) => void;
  readOnly?: boolean;
}

export function PhoneRow({ value, onChange, readOnly }: PhoneRowProps) {
  return (
    <View style={{ flexDirection: "row", gap: 10 }}>
      <View
        style={{
          paddingHorizontal: 14,
          borderWidth: 1.5,
          borderColor: C.border,
          borderRadius: 12,
          backgroundColor: C.tealLight,
          height: 48,
          minWidth: 62,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text style={{ fontSize: 14, fontWeight: "600", color: C.text }}>+63</Text>
      </View>
      <TextInput
        value={value}
        onChangeText={(t) => onChange(t.replace(/\D/g, ""))}
        placeholder="9xx xxx xxxx"
        placeholderTextColor={C.muted}
        keyboardType="phone-pad"
        maxLength={10}
        editable={!readOnly}
        style={{
          flex: 1,
          borderWidth: 1.5,
          borderColor: C.border,
          borderRadius: 12,
          backgroundColor: readOnly ? "#EEF7F6" : C.tealLight,
          paddingHorizontal: 14,
          fontSize: 14,
          color: C.text,
          height: 48,
        }}
      />
    </View>
  );
}
