import { View, Text, TouchableOpacity } from "react-native";
import Svg, { Path } from "react-native-svg";
import { C } from "../constants/colors";
import { BackBtn } from "../components/BackBtn";

export function UnderConstructionScreen({
  featureName,
  onBack,
}: {
  featureName?: string;
  onBack: () => void;
}) {
  return (
    <View style={{ flex: 1, backgroundColor: C.white }}>
      <View style={{ paddingHorizontal: 24, paddingTop: 16 }}>
        <BackBtn onBack={onBack} />
      </View>

      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 36 }}>
        <View style={{ width: 88, height: 88, borderRadius: 44,
          backgroundColor: C.tealLight, borderWidth: 2, borderColor: C.tealBorder,
          alignItems: "center", justifyContent: "center", marginBottom: 24 }}>
          <Svg width="40" height="40" viewBox="0 0 24 24" fill="none"
            stroke={C.teal} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <Path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
          </Svg>
        </View>

        <Text style={{ fontSize: 20, fontWeight: "700", color: C.text,
          marginBottom: 10, textAlign: "center" }}>
          {featureName ?? "This Feature"}
        </Text>

        <View style={{ backgroundColor: "#FEF3C7", borderWidth: 1, borderColor: C.orange,
          borderRadius: 20, paddingHorizontal: 14, paddingVertical: 4, marginBottom: 16 }}>
          <Text style={{ fontSize: 11, fontWeight: "700", color: C.orange,
            letterSpacing: 0.8, textTransform: "uppercase" }}>
            Under Development
          </Text>
        </View>

        <Text style={{ fontSize: 13.5, color: C.sub, textAlign: "center", lineHeight: 23 }}>
          We're still building this part of the app. Please check back soon — it's coming in a future update.
        </Text>

        <TouchableOpacity onPress={onBack} activeOpacity={0.8}
          style={{ marginTop: 36, paddingVertical: 12, paddingHorizontal: 32,
            backgroundColor: C.teal, borderRadius: 14, elevation: 4,
            shadowColor: C.teal, shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3, shadowRadius: 8 }}>
          <Text style={{ color: C.white, fontSize: 14, fontWeight: "600" }}>Go Back</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
