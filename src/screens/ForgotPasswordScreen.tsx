import { useState } from "react";
import { View, Text } from "react-native";
import { C } from "../constants/colors";
import { PrimaryBtn } from "../components/PrimaryBtn";
import { BackBtn } from "../components/BackBtn";
import { PhoneRow } from "../components/PhoneRow";
import { InputRow } from "../components/InputRow";

interface ForgotPasswordScreenProps {
  onBack: () => void;
  onNext: (phone: string) => void;
}

export function ForgotPasswordScreen({ onBack, onNext }: ForgotPasswordScreenProps) {
  const [phone, setPhone] = useState("");

  return (
    <View style={{ flex: 1, backgroundColor: C.white }}>
      <View style={{ paddingHorizontal: 24, paddingTop: 16 }}>
        <BackBtn onBack={onBack} />
      </View>

      <View style={{ flex: 1, paddingHorizontal: 24, paddingTop: 20 }}>
        <Text style={{ fontSize: 24, fontWeight: "700", color: C.text,
          marginBottom: 10, lineHeight: 30 }}>
          Enter your phone number connected to your account
        </Text>
        <Text style={{ fontSize: 13, color: C.sub, marginBottom: 28, lineHeight: 21 }}>
          We'll send you a verification code
        </Text>

        <InputRow label="Enter Phone Number">
          <PhoneRow value={phone} onChange={setPhone} />
        </InputRow>

        <View style={{ marginTop: "auto" as any, paddingBottom: 28 }}>
          <PrimaryBtn label="Next"
            onPress={() => phone.length >= 10 && onNext(phone)}
            disabled={phone.length < 10} />
        </View>
      </View>
    </View>
  );
}
