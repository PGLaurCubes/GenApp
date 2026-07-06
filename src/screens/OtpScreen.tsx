import { useState, useRef, useCallback } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { C } from "../constants/colors";
import { PrimaryBtn } from "../components/PrimaryBtn";
import { BackBtn } from "../components/BackBtn";
import { StepBar } from "../components/StepBar";

interface OtpScreenProps {
  phone: string;
  onBack: () => void;
  onDone: () => void;
  title?: string;
  subtitle?: string;
}

export function OtpScreen({ phone, onBack, onDone, title, subtitle }: OtpScreenProps) {
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const refs = [
    useRef<TextInput>(null), useRef<TextInput>(null), useRef<TextInput>(null),
    useRef<TextInput>(null), useRef<TextInput>(null), useRef<TextInput>(null),
  ];

  const handleChange = useCallback((i: number, val: string) => {
    const d = val.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[i] = d;
    setDigits(next);
    if (d && i < 5) refs[i + 1].current?.focus();
  }, [digits]);

  const handleKey = useCallback((i: number, key: string) => {
    if (key === "Backspace" && !digits[i] && i > 0) refs[i - 1].current?.focus();
  }, [digits]);

  const filled = digits.every((d) => d !== "");

  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.white }}
      contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">

      <View style={{ paddingHorizontal: 24, paddingTop: 16 }}>
        <BackBtn onBack={onBack} />
        <StepBar step={2} />
      </View>

      <View style={{ flex: 1, paddingHorizontal: 24, paddingTop: 20 }}>
        <Text style={{ fontSize: 20, fontWeight: "700", color: C.text, marginBottom: 10 }}>
          {title ?? "Input 6-digit code"}
        </Text>
        <Text style={{ fontSize: 13, color: C.sub, marginBottom: 32, lineHeight: 21 }}>
          {subtitle ?? `We sent a 6-digit code to +63 ${phone}.`}
        </Text>

        <View style={{ flexDirection: "row", gap: 9, justifyContent: "center", marginBottom: 20 }}>
          {digits.map((d, i) => (
            <TextInput
              key={i}
              ref={refs[i]}
              value={d}
              onChangeText={(val) => handleChange(i, val)}
              onKeyPress={({ nativeEvent }) => handleKey(i, nativeEvent.key)}
              keyboardType="numeric"
              maxLength={1}
              style={{
                width: 44, height: 52, textAlign: "center",
                borderWidth: 1.5, borderColor: d ? C.teal : C.border,
                borderRadius: 12, backgroundColor: d ? C.tealLight : C.inputBg,
                fontSize: 22, fontWeight: "700", color: C.text,
              }}
            />
          ))}
        </View>

        <TouchableOpacity style={{ marginBottom: 32 }}>
          <Text style={{ fontSize: 13, fontWeight: "600", color: C.orange }}>Resend Code</Text>
        </TouchableOpacity>

        <PrimaryBtn label="Continue" onPress={onDone} disabled={!filled} />
      </View>
    </ScrollView>
  );
}
