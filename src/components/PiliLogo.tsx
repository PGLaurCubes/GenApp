import Svg, { Rect, Path, Circle } from "react-native-svg";
import { C } from "../constants/colors";

export function PiliLogo({ size = 80 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect width="100" height="100" rx="22" fill={C.teal} />
      <Path
        d="M50 18C50 18 30 24 30 46c0 14 8 24 20 32 12-8 20-18 20-32C70 24 50 18 50 18Z"
        fill="white"
        opacity="0.12"
      />
      <Path
        d="M38 50l8 10 17-22"
        stroke="white"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx="50" cy="83" r="3" fill="#5ED9CC" />
    </Svg>
  );
}
