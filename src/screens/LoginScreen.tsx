import { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { C } from "../constants/colors";
import { PiliLogo } from "../components/PiliLogo";
import { PrimaryBtn } from "../components/PrimaryBtn";
import { PhoneRow } from "../components/PhoneRow";
import { InputRow } from "../components/InputRow";
import { ErrorMsg } from "../components/ErrorMsg";

interface LoginScreenProps {
  onContinue: (phone: string) => void;
  onRegister: () => void;
  onTerms: () => void;
  onPrivacy: () => void;
}

export function LoginScreen({ onContinue, onRegister, onTerms, onPrivacy }: LoginScreenProps) {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const handleContinue = () => {
    if (phone.length < 10) { setError("Please enter a valid 10-digit phone number."); return; }
    setError("");
    onContinue(phone);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.white }}
      contentContainerStyle={{ flexGrow: 1 }}
      keyboardShouldPersistTaps="handled">

      <View style={{ margin: 24, marginBottom: 0, backgroundColor: C.tealLight,
        borderRadius: 16, alignItems: "center", justifyContent: "center",
        paddingVertical: 28, borderWidth: 1.5, borderColor: C.tealBorder }}>
        <PiliLogo size={70} />
      </View>

      <View style={{ padding: 24, flex: 1 }}>
        <Text style={{ fontSize: 22, fontWeight: "700", color: C.text, marginBottom: 8, lineHeight: 29 }}>
          Welcome to Pili App
        </Text>
        <Text style={{ fontSize: 13, color: C.sub, marginBottom: 24, lineHeight: 21 }}>
          Enter your phone number to log-in to an existing account or instantly set up your new account.
        </Text>

        <InputRow label="Enter Phone Number">
          <PhoneRow value={phone} onChange={(v) => { setPhone(v); setError(""); }} />
          {error ? <ErrorMsg msg={error} /> : null}
        </InputRow>

        <PrimaryBtn label="Continue" onPress={handleContinue} disabled={phone.length < 10} />

        <View style={{ flexDirection: "row", alignItems: "center", gap: 12, marginVertical: 20 }}>
          <View style={{ flex: 1, height: 1, backgroundColor: "#E2E8F0" }} />
          <TouchableOpacity onPress={onRegister}>
            <Text style={{ fontSize: 12, color: C.teal, fontWeight: "600",
              textDecorationLine: "underline" }}>
              Don't have an account yet?
            </Text>
          </TouchableOpacity>
          <View style={{ flex: 1, height: 1, backgroundColor: "#E2E8F0" }} />
        </View>

        <Text style={{ fontSize: 11.5, color: C.muted, textAlign: "center", lineHeight: 20 }}>
          By continuing, you agree to our{" "}
          <Text onPress={onTerms} style={{ color: C.teal, fontWeight: "600",
            textDecorationLine: "underline" }}>Terms and Conditions</Text>
          {" "}and verify that you have read our{" "}
          <Text onPress={onPrivacy} style={{ color: C.teal, fontWeight: "600",
            textDecorationLine: "underline" }}>Privacy Policy</Text>.
        </Text>
      </View>
      <View style={{ height: 24 }} />
    </ScrollView>
  );
}
