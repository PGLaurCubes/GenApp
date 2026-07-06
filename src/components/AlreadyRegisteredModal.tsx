import { Modal, View, Text } from "react-native";
import Svg, { Circle, Line } from "react-native-svg";
import { C } from "../constants/colors";
import { PrimaryBtn } from "./PrimaryBtn";

interface AlreadyRegisteredModalProps {
  visible: boolean;
  onGoToLogin: () => void;
}

export function AlreadyRegisteredModal({ visible, onGoToLogin }: AlreadyRegisteredModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View
        style={{
          flex: 1,
          backgroundColor: "rgba(15,23,42,0.45)",
          alignItems: "center",
          justifyContent: "center",
          paddingHorizontal: 28,
        }}
      >
        <View
          style={{
            width: "100%",
            backgroundColor: C.white,
            borderRadius: 20,
            padding: 28,
            alignItems: "center",
            gap: 12,
            elevation: 10,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.18,
            shadowRadius: 20,
          }}
        >
          {/* Icon */}
          <View
            style={{
              width: 52,
              height: 52,
              borderRadius: 26,
              backgroundColor: "#FEF3C7",
              borderWidth: 2,
              borderColor: C.orange,
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 4,
            }}
          >
            <Svg width="24" height="24" viewBox="0 0 24 24" fill="none"
              stroke={C.orange} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <Circle cx="12" cy="12" r="10" />
              <Line x1="12" y1="8" x2="12" y2="12" />
              <Line x1="12" y1="16" x2="12.01" y2="16" />
            </Svg>
          </View>

          <Text style={{ fontSize: 16, fontWeight: "700", color: C.text, textAlign: "center", lineHeight: 22 }}>
            This phone number is already registered.
          </Text>

          <Text style={{ fontSize: 12.5, color: C.sub, textAlign: "center", lineHeight: 20 }}>
            Please use an unregistered phone number to create a new account, or sign in with this phone number if you already have an account.
          </Text>

          <View style={{ width: "100%", marginTop: 8 }}>
            <PrimaryBtn label="Go Back to Login" onPress={onGoToLogin} />
          </View>
        </View>
      </View>
    </Modal>
  );
}
