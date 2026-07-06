import { TouchableOpacity } from "react-native";
import Svg, { Path } from "react-native-svg";
import { C } from "../constants/colors";

export function BackBtn({ onBack }: { onBack: () => void }) {
  return (
    <TouchableOpacity
      onPress={onBack}
      activeOpacity={0.7}
      style={{ paddingVertical: 4, paddingHorizontal: 0, alignSelf: "flex-start" }}
    >
      <Svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <Path
          d="M14 18L8 11 14 4"
          stroke={C.text}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </TouchableOpacity>
  );
}
