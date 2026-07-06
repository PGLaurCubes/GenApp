import { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { C } from "../constants/colors";
import { PiliLogo } from "../components/PiliLogo";
import { PrimaryBtn } from "../components/PrimaryBtn";
import { BackBtn } from "../components/BackBtn";
import { PhoneRow } from "../components/PhoneRow";
import { PasswordInput } from "../components/PasswordInput";
import { Checkbox } from "../components/Checkbox";
import { InputRow } from "../components/InputRow";
import { ErrorMsg } from "../components/ErrorMsg";

interface WelcomeBackScreenProps {
  phone: string;
  onBack: () => void;
  onSuccess: () => void;
  onForgot: () => void;
}

export function WelcomeBackScreen({ phone, onBack, onSuccess, onForgot }: WelcomeBackScreenProps) {
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");

  const handleContinue = () => {
    if (!password) { setError("Please enter your password."); return; }
    setError("");
    onSuccess();
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.white }}
      contentContainerStyle={{ flexGrow: 1 }}
      keyboardShouldPersistTaps="handled">

      <View style={{ paddingHorizontal: 24, paddingTop: 16 }}>
        <BackBtn onBack={onBack} />
      </View>

      <View style={{ alignItems: "center", paddingVertical: 24, paddingHorizontal: 24 }}>
        <View style={{ width: 72, height: 72, borderRadius: 36,
          backgroundColor: C.tealLight, borderWidth: 2.5, borderColor: C.tealBorder,
          alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
          <PiliLogo size={52} />
        </View>
        <Text style={{ fontSize: 22, fontWeight: "700", color: C.text, marginBottom: 6, textAlign: "center" }}>
          Welcome Back!
        </Text>
        <Text style={{ fontSize: 13, color: C.sub, textAlign: "center", lineHeight: 20 }}>
          Enter your password to continue
        </Text>
      </View>

      <View style={{ paddingHorizontal: 24, flex: 1 }}>
        <InputRow label="Enter Phone Number">
          <PhoneRow value={phone} onChange={() => {}} readOnly />
        </InputRow>

        <InputRow label="Password">
          <PasswordInput value={password} onChange={(v) => { setPassword(v); setError(""); }} />
          {error ? <ErrorMsg msg={error} /> : null}
        </InputRow>

        <View style={{ flexDirection: "row", alignItems: "center",
          justifyContent: "space-between", marginBottom: 24 }}>
          <Checkbox checked={remember} onChange={setRemember} label="Remember me" />
          <TouchableOpacity onPress={onForgot}>
            <Text style={{ fontSize: 12, fontWeight: "600", color: C.orange }}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>

        <PrimaryBtn label="Continue" onPress={handleContinue} disabled={!password} />
      </View>
      <View style={{ height: 24 }} />
    </ScrollView>
  );
}
