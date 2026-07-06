import { useState } from "react";
import { View, Text, ScrollView, TextInput } from "react-native";
import { C } from "../constants/colors";
import { PrimaryBtn } from "../components/PrimaryBtn";
import { BackBtn } from "../components/BackBtn";
import { PhoneRow } from "../components/PhoneRow";
import { TextInput as AppTextInput } from "../components/TextInput";
import { PasswordInput } from "../components/PasswordInput";
import { InputRow } from "../components/InputRow";
import { StepBar } from "../components/StepBar";
import { AlreadyRegisteredModal } from "../components/AlreadyRegisteredModal";

interface RegisterInfoScreenProps {
  onBack: () => void;
  onNext: (phone: string, password: string) => void;
  isPhoneRegistered: (phone: string) => boolean;
  onGoToLogin: () => void;
}

export function RegisterInfoScreen({ onBack, onNext, isPhoneRegistered, onGoToLogin }: RegisterInfoScreenProps) {
  const [phone, setPhone] = useState("");
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [age, setAge] = useState("");
  const [dob, setDob] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showModal, setShowModal] = useState(false);

  const pwLen = password.length >= 8;
  const pwMix = /[a-zA-Z]/.test(password) && /[0-9]/.test(password);
  const canSubmit = phone.length >= 10 && first && last && age && dob && email && pwLen && pwMix;

  const handleVerify = () => {
    if (!canSubmit) return;
    if (isPhoneRegistered(phone)) { setShowModal(true); return; }
    onNext(phone, password);
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.white }}>
      <View style={{ paddingHorizontal: 24, paddingTop: 16 }}>
        <BackBtn onBack={onBack} />
        <StepBar step={1} />
        <Text style={{ fontSize: 20, fontWeight: "700", color: C.text, marginTop: 14, lineHeight: 28 }}>
          Complete your account setup
        </Text>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 24, paddingTop: 18 }}
        keyboardShouldPersistTaps="handled">

        <InputRow label="Enter phone number">
          <PhoneRow value={phone} onChange={setPhone} />
        </InputRow>

        <InputRow label="First Name">
          <AppTextInput value={first} onChange={setFirst} placeholder="Juan" />
        </InputRow>

        <InputRow label="Last Name">
          <AppTextInput value={last} onChange={setLast} placeholder="dela Cruz" />
        </InputRow>

        <View style={{ flexDirection: "row", gap: 12, marginBottom: 16 }}>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 12, fontWeight: "600", color: C.text, marginBottom: 6 }}>Age</Text>
            <TextInput value={age} onChangeText={setAge} placeholder="25"
              placeholderTextColor={C.muted} keyboardType="numeric"
              style={{ paddingHorizontal: 12, paddingVertical: 12, borderWidth: 1.5,
                borderColor: C.border, borderRadius: 12, backgroundColor: C.tealLight,
                fontSize: 13.5, color: C.text }} />
          </View>
          <View style={{ flex: 2 }}>
            <Text style={{ fontSize: 12, fontWeight: "600", color: C.text, marginBottom: 6 }}>Date of Birth</Text>
            <TextInput value={dob} onChangeText={setDob} placeholder="YYYY-MM-DD"
              placeholderTextColor={C.muted}
              style={{ paddingHorizontal: 12, paddingVertical: 12, borderWidth: 1.5,
                borderColor: C.border, borderRadius: 12, backgroundColor: C.tealLight,
                fontSize: 13, color: C.text }} />
          </View>
        </View>

        <InputRow label="E-mail">
          <AppTextInput value={email} onChange={setEmail} placeholder="juan@email.com" keyboardType="email-address" />
        </InputRow>

        <View style={{ marginBottom: 10 }}>
          <Text style={{ fontSize: 12, fontWeight: "600", color: C.text, marginBottom: 6 }}>Password</Text>
          <PasswordInput value={password} onChange={setPassword} placeholder="Create a password" />
          <View style={{ marginTop: 8, gap: 4 }}>
            {[{ ok: pwLen, msg: "At least 8 characters" }, { ok: pwMix, msg: "Must include letters and numbers" }]
              .map(({ ok, msg }) => (
                <Text key={msg} style={{ fontSize: 11.5, color: ok ? C.success : C.danger }}>
                  {ok ? "✓" : "✕"} {msg}
                </Text>
              ))}
          </View>
        </View>

        <View style={{ paddingBottom: 28 }}>
          <PrimaryBtn label="Verify Account" onPress={handleVerify} disabled={!canSubmit} />
        </View>
      </ScrollView>

      <AlreadyRegisteredModal visible={showModal}
        onGoToLogin={() => { setShowModal(false); onGoToLogin(); }} />
    </View>
  );
}
