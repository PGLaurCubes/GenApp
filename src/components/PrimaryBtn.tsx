import { TouchableOpacity, Text } from "react-native";
import { C } from "../constants/colors";

interface PrimaryBtnProps {
  label: string;
  onPress?: () => void;
  disabled?: boolean;
}

export function PrimaryBtn({ label, onPress, disabled }: PrimaryBtnProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
      style={{
        width: "100%",
        paddingVertical: 14,
        backgroundColor: disabled ? "#A7C8C4" : C.teal,
        borderRadius: 14,
        alignItems: "center",
        justifyContent: "center",
        elevation: disabled ? 0 : 4,
        shadowColor: C.teal,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: disabled ? 0 : 0.3,
        shadowRadius: 8,
      }}
    >
      <Text style={{ color: C.white, fontSize: 15, fontWeight: "600", letterSpacing: 0.2 }}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}
