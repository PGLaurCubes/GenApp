import { TextInput as RNTextInput } from "react-native";
import { C } from "../constants/colors";

interface TextInputProps {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  keyboardType?: "default" | "email-address" | "numeric" | "phone-pad";
}

export function TextInput({ value, onChange, placeholder, keyboardType = "default" }: TextInputProps) {
  return (
    <RNTextInput
      value={value}
      onChangeText={onChange}
      placeholder={placeholder}
      placeholderTextColor={C.muted}
      keyboardType={keyboardType}
      style={{
        paddingHorizontal: 14,
        paddingVertical: 12,
        borderWidth: 1.5,
        borderColor: C.border,
        borderRadius: 12,
        backgroundColor: C.tealLight,
        fontSize: 13.5,
        color: C.text,
      }}
    />
  );
}
