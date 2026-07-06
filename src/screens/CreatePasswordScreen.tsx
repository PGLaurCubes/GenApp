import { useState } from "react";
import { View, Text, ScrollView } from "react-native";
import { C } from "../constants/colors";
import { PrimaryBtn } from "../components/PrimaryBtn";
import { BackBtn } from "../components/BackBtn";
import { PasswordInput } from "../components/PasswordInput";
import { InputRow } from "../components/InputRow";
import { ErrorMsg } from "../components/ErrorMsg";

interface CreatePasswordScreenProps {
  onBack: () => void;
  onReset: () => void;
}

export function CreatePasswordScreen({ onBack, onReset }: CreatePasswordScreenProps) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const pwLen = password.length >= 8;
  const pwMix = /[a-zA-Z]/.test(password) && /[0-9]/.test(password);
  const pwMatch = password === confirm && confirm.length > 0;
  const canReset = pwLen && pwMix && pwMatch;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.white }}
      contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">

      <View style={{ paddingHorizontal: 24, paddingTop: 16 }}>
        <BackBtn onBack={onBack} />
      </View>

      <View style={{ flex: 1, paddingHorizontal: 24, paddingTop: 20 }}>
        <Text style={{ fontSize: 22, fontWeight: "700", color: C.text, marginBottom: 8 }}>
          Create Password
        </Text>
        <Text style={{ fontSize: 13, color: C.sub, marginBottom: 28, lineHeight: 21 }}>
          Choose a strong password for your account
        </Text>

        <InputRow label="Password">
          <PasswordInput value={password} onChange={setPassword} placeholder="Password" />
          <View style={{ marginTop: 8, gap: 4 }}>
            {[{ ok: pwLen, msg: "At least 8 characters" }, { ok: pwMix, msg: "Must include letters and numbers" }]
              .map(({ ok, msg }) => (
                <Text key={msg} style={{ fontSize: 11.5, color: ok ? C.success : C.danger }}>
                  {ok ? "✓" : "✕"} {msg}
                </Text>
              ))}
          </View>
        </InputRow>

        <InputRow label="Confirm Password">
          <PasswordInput value={confirm} onChange={setConfirm} placeholder="Confirm Password" />
          {confirm.length > 0 && !pwMatch ? <ErrorMsg msg="Passwords do not match." /> : null}
          {pwMatch ? (
            <Text style={{ fontSize: 11.5, color: C.success, marginTop: 6 }}>✓ Passwords match</Text>
          ) : null}
        </InputRow>

        <View style={{ marginTop: "auto" as any, paddingBottom: 28 }}>
          <PrimaryBtn label="Reset Password" onPress={onReset} disabled={!canReset} />
        </View>
      </View>
    </ScrollView>
  );
}
