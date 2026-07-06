import { useState } from "react";
import { View, TextInput, TouchableOpacity } from "react-native";
import Svg, { Path, Line, Circle } from "react-native-svg";
import { C } from "../constants/colors";

interface PasswordInputProps {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}

export function PasswordInput({ value, onChange, placeholder = "Password" }: PasswordInputProps) {
  const [show, setShow] = useState(false);

  return (
    <View style={{ position: "relative" }}>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={C.muted}
        secureTextEntry={!show}
        style={{
          borderWidth: 1.5,
          borderColor: C.border,
          borderRadius: 12,
          backgroundColor: C.tealLight,
          paddingHorizontal: 14,
          paddingRight: 48,
          paddingVertical: 12,
          fontSize: 13.5,
          color: C.text,
        }}
      />
      <TouchableOpacity
        onPress={() => setShow(!show)}
        activeOpacity={0.7}
        style={{
          position: "absolute",
          right: 12,
          top: 0,
          bottom: 0,
          justifyContent: "center",
          padding: 4,
        }}
      >
        {show ? (
          <Svg width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke={C.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <Path d="M17.94 17.94A10.07 10.07 0 0112 20C7 20 2.73 16.39 1 12a18.45 18.45 0 015.06-5.94" />
            <Path d="M9.9 4.24A9.12 9.12 0 0112 4c5 0 9.27 3.61 11 8a18.5 18.5 0 01-2.16 3.19" />
            <Line x1="1" y1="1" x2="23" y2="23" />
          </Svg>
        ) : (
          <Svg width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke={C.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <Path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <Circle cx="12" cy="12" r="3" />
          </Svg>
        )}
      </TouchableOpacity>
    </View>
  );
}
