// Required install: npx expo install expo-linear-gradient react-native-svg
import { useRef, useState, useCallback } from "react";
import { View, Text, ScrollView, TouchableOpacity, Image, NativeSyntheticEvent, NativeScrollEvent } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Svg, { Path, Rect, Circle, Polygon, Line } from "react-native-svg";
import { C } from "../constants/colors";

const IMG = {
  explore1: "https://images.unsplash.com/photo-1537495988501-f9cd94a78f3e?w=400&q=80",
  explore2: "https://images.unsplash.com/photo-1768199455274-16a9e15946f5?w=400&q=80",
  explore3: "https://images.unsplash.com/photo-1581493407749-e8179b13efdd?w=400&q=80",
  explore4: "https://images.unsplash.com/photo-1536489885071-87983c3e2859?w=400&q=80",
  news1: "https://images.unsplash.com/photo-1706477002992-64ba500049e3?w=600&q=80",
  news2: "https://images.unsplash.com/photo-1669991504272-19c28fd98c15?w=600&q=80",
};

const QUICK_ACTIONS = [
  { label: "e-Services", color: C.teal },
  { label: "Permits", color: "#3B82F6" },
  { label: "Pay Now", color: "#10B981" },
  { label: "Report Issue", color: "#EF4444" },
  { label: "City Projects", color: "#8B5CF6" },
  { label: "Announcements", color: C.orange },
  { label: "City Profile", color: "#14B8A6" },
  { label: "Emergency", color: "#DC2626" },
];

const TRANSPARENCY = [
  { label: "Programs &\nProjects", color: "#3B82F6" },
  { label: "Annual\nReport", color: "#10B981" },
  { label: "Budget\nReport", color: C.orange },
  { label: "City\nOrdinances", color: "#8B5CF6" },
  { label: "Minutes", color: "#EF4444" },
  { label: "Transactions", color: C.teal },
];

const EXPLORE = [
  { label: "Local Cuisine", sub: "Taste Pili's best", img: IMG.explore1 },
  { label: "Street Markets", sub: "Discover local spots", img: IMG.explore2 },
  { label: "Night Life", sub: "After dark in Pili", img: IMG.explore3 },
  { label: "Local Eats", sub: "Authentic flavors", img: IMG.explore4 },
];

const NEWS = [
  { title: "Pili LGU Strengthens Drive to Promote Proper Waste Disposal", date: "July 1, 2025", img: IMG.news1 },
  { title: "5 Things About Pili That Are Flooding Improvements This Season", date: "June 28, 2025", img: IMG.news2 },
];

export function HomeScreen({ onLogout, onFeature }: {
  onLogout: () => void;
  onFeature: (name: string) => void;
}) {
  const scrollRef = useRef<ScrollView>(null);
  const [showTop, setShowTop] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  const handleScroll = useCallback((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    setShowTop(e.nativeEvent.contentOffset.y > 240);
  }, []);

  const scrollToTop = () => scrollRef.current?.scrollTo({ y: 0, animated: true });

  return (
    <View style={{ flex: 1, backgroundColor: "#F8FAFC" }}>
      <ScrollView ref={scrollRef} onScroll={handleScroll} scrollEventThrottle={16}
        style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 80 }}>

        {/* Header */}
        <LinearGradient colors={[C.tealDark, C.teal, "#14B8A6"]}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
          style={{ padding: 20, paddingBottom: 28 }}>
          <View style={{ flexDirection: "row", alignItems: "center",
            justifyContent: "space-between", marginBottom: 18 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <View style={{ width: 36, height: 36, borderRadius: 18,
                backgroundColor: "rgba(255,255,255,0.25)",
                borderWidth: 2, borderColor: "rgba(255,255,255,0.5)",
                alignItems: "center", justifyContent: "center" }}>
                <Svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                  stroke="white" strokeWidth="2" strokeLinecap="round">
                  <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <Circle cx="12" cy="7" r="4" />
                </Svg>
              </View>
              <View>
                <Text style={{ fontSize: 10, color: "rgba(255,255,255,0.7)" }}>Marhay na aga,</Text>
                <Text style={{ fontSize: 15, color: "#fff", fontWeight: "700" }}>Citizen!</Text>
              </View>
            </View>
            <TouchableOpacity onPress={() => onFeature("Notifications")} activeOpacity={0.7}
              style={{ width: 36, height: 36, borderRadius: 18,
                backgroundColor: "rgba(255,255,255,0.18)",
                alignItems: "center", justifyContent: "center" }}>
              <Svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <Path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <Path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </Svg>
            </TouchableOpacity>
          </View>
          <Text style={{ fontSize: 22, fontWeight: "800", color: "#fff", lineHeight: 28 }}>
            Welcome to Pili! 🌿
          </Text>
          <Text style={{ fontSize: 12, color: "rgba(255,255,255,0.75)", marginTop: 2 }}>
            Municipality of Pili, Camarines Sur
          </Text>
        </LinearGradient>

        {/* Quick Actions */}
        <View style={{ padding: 16, paddingBottom: 0 }}>
          <Text style={{ fontSize: 14, fontWeight: "700", color: C.text, marginBottom: 14 }}>
            What would you like to do?
          </Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
            {QUICK_ACTIONS.map(({ label, color }) => (
              <TouchableOpacity key={label} onPress={() => onFeature(label)} activeOpacity={0.8}
                style={{ width: "22%", backgroundColor: C.white, borderRadius: 14,
                  paddingVertical: 12, paddingHorizontal: 4,
                  alignItems: "center", gap: 6, elevation: 2,
                  shadowColor: "#000", shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.07, shadowRadius: 4 }}>
                <View style={{ width: 38, height: 38, borderRadius: 12,
                  backgroundColor: color + "18", alignItems: "center", justifyContent: "center" }}>
                  <Svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                    stroke={color} strokeWidth="2" strokeLinecap="round">
                    <Rect x="2" y="3" width="20" height="14" rx="2" />
                    <Line x1="8" y1="21" x2="16" y2="21" />
                    <Line x1="12" y1="17" x2="12" y2="21" />
                  </Svg>
                </View>
                <Text style={{ fontSize: 9.5, fontWeight: "600", color: C.sub,
                  textAlign: "center", lineHeight: 13 }}>{label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Help Banner */}
        <TouchableOpacity onPress={() => onFeature("Feedback")} activeOpacity={0.9}
          style={{ margin: 16, marginBottom: 0 }}>
          <LinearGradient colors={[C.teal, "#14B8A6"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            style={{ borderRadius: 16, padding: 16, flexDirection: "row",
              alignItems: "center", justifyContent: "space-between" }}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 13, fontWeight: "700", color: "#fff", marginBottom: 3 }}>
                Help us improve our city
              </Text>
              <Text style={{ fontSize: 11, color: "rgba(255,255,255,0.8)", lineHeight: 17 }}>
                Submit feedback and help shape Pili's future
              </Text>
            </View>
            <View style={{ width: 34, height: 34, borderRadius: 17,
              backgroundColor: "rgba(255,255,255,0.2)",
              alignItems: "center", justifyContent: "center", marginLeft: 12 }}>
              <Svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <Path d="M5 12h14M12 5l7 7-7 7" />
              </Svg>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {/* Explore Pili */}
        <View style={{ paddingTop: 20 }}>
          <View style={{ flexDirection: "row", alignItems: "center",
            justifyContent: "space-between", paddingHorizontal: 16, marginBottom: 12 }}>
            <Text style={{ fontSize: 14, fontWeight: "700", color: C.text }}>Explore Pili</Text>
            <TouchableOpacity onPress={() => onFeature("Explore Pili")}>
              <Text style={{ fontSize: 11.5, fontWeight: "600", color: C.teal }}>See all</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}>
            {EXPLORE.map((item) => (
              <TouchableOpacity key={item.label} onPress={() => onFeature(item.label)}
                activeOpacity={0.85} style={{ width: 140 }}>
                <Image source={{ uri: item.img }}
                  style={{ width: 140, height: 96, borderRadius: 14, marginBottom: 8 }}
                  resizeMode="cover" />
                <Text style={{ fontSize: 12, fontWeight: "700", color: C.text, marginBottom: 2 }}>
                  {item.label}
                </Text>
                <Text style={{ fontSize: 10.5, color: C.muted }}>{item.sub}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Transparency */}
        <View style={{ padding: 16, paddingBottom: 0 }}>
          <Text style={{ fontSize: 14, fontWeight: "700", color: C.text, marginBottom: 14 }}>
            Transparency & Good Governance
          </Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
            {TRANSPARENCY.map(({ label, color }) => (
              <TouchableOpacity key={label} onPress={() => onFeature(label)} activeOpacity={0.8}
                style={{ width: "30%", backgroundColor: C.white, borderRadius: 14,
                  paddingVertical: 14, paddingHorizontal: 8,
                  alignItems: "center", gap: 8, elevation: 2,
                  shadowColor: "#000", shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.07, shadowRadius: 4 }}>
                <View style={{ width: 38, height: 38, borderRadius: 12,
                  backgroundColor: color + "18", alignItems: "center", justifyContent: "center" }}>
                  <Svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                    stroke={color} strokeWidth="2" strokeLinecap="round">
                    <Path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <Polygon points="14 2 14 8 20 8" />
                    <Line x1="9" y1="13" x2="15" y2="13" />
                    <Line x1="9" y1="17" x2="13" y2="17" />
                  </Svg>
                </View>
                <Text style={{ fontSize: 9.5, fontWeight: "600", color: C.sub,
                  textAlign: "center", lineHeight: 13 }}>{label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Latest News */}
        <View style={{ padding: 16 }}>
          <View style={{ flexDirection: "row", alignItems: "center",
            justifyContent: "space-between", marginBottom: 14 }}>
            <Text style={{ fontSize: 14, fontWeight: "700", color: C.text }}>Discover Latest News</Text>
            <TouchableOpacity onPress={() => onFeature("News")}>
              <Text style={{ fontSize: 11.5, fontWeight: "600", color: C.teal }}>See all</Text>
            </TouchableOpacity>
          </View>
          <View style={{ gap: 12 }}>
            {NEWS.map((n) => (
              <TouchableOpacity key={n.title} onPress={() => onFeature("News")} activeOpacity={0.85}
                style={{ backgroundColor: C.white, borderRadius: 14, overflow: "hidden",
                  elevation: 3, shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.08, shadowRadius: 6 }}>
                <Image source={{ uri: n.img }}
                  style={{ width: "100%", height: 130 }} resizeMode="cover" />
                <View style={{ padding: 14 }}>
                  <Text style={{ fontSize: 10, fontWeight: "700", color: C.teal,
                    textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>
                    Latest News
                  </Text>
                  <Text style={{ fontSize: 12.5, fontWeight: "600", color: C.text,
                    marginBottom: 6, lineHeight: 18 }}>{n.title}</Text>
                  <Text style={{ fontSize: 10.5, color: C.muted }}>{n.date}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Scroll to top button */}
      {showTop && (
        <TouchableOpacity onPress={scrollToTop} activeOpacity={0.85}
          style={{ position: "absolute", bottom: 70, right: 16, width: 42, height: 42,
            borderRadius: 21, backgroundColor: C.teal, alignItems: "center",
            justifyContent: "center", elevation: 6,
            shadowColor: C.teal, shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.35, shadowRadius: 8 }}>
          <Svg width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <Path d="M18 15l-6-6-6 6" />
          </Svg>
        </TouchableOpacity>
      )}

      {/* Bottom tab bar */}
      <View style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 60,
        backgroundColor: C.white, borderTopWidth: 1, borderTopColor: "#F1F5F9",
        flexDirection: "row", alignItems: "center", elevation: 10,
        shadowColor: "#000", shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.06, shadowRadius: 6 }}>
        {["Home", "Search", "Explore", "Alerts", "Profile"].map((label, i) => (
          <TouchableOpacity key={label} onPress={() => { setActiveTab(i); if (i !== 0) onFeature(label); }}
            activeOpacity={0.7}
            style={{ flex: 1, alignItems: "center", justifyContent: "center",
              paddingVertical: 8, gap: 3 }}>
            <TabIcon type={label} active={activeTab === i} />
            <Text style={{ fontSize: 9.5, fontWeight: "600",
              color: activeTab === i ? C.teal : C.muted }}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

function TabIcon({ type, active }: { type: string; active: boolean }) {
  const color = active ? C.teal : C.muted;
  if (type === "Home")
    return <Svg width="20" height="20" viewBox="0 0 24 24" fill={active ? C.teal : "none"}
      stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <Path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <Polygon points="9 22 9 12 15 12 15 22" fill={active ? "white" : "none"} />
    </Svg>;
  if (type === "Search")
    return <Svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth="2" strokeLinecap="round">
      <Circle cx="11" cy="11" r="8" /><Line x1="21" y1="21" x2="16.65" y2="16.65" />
    </Svg>;
  if (type === "Explore")
    return <Svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <Circle cx="12" cy="12" r="10" />
      <Polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"
        fill={active ? C.teal : "none"} stroke={color} />
    </Svg>;
  if (type === "Alerts")
    return <Svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <Path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <Path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </Svg>;
  return <Svg width="20" height="20" viewBox="0 0 24 24" fill={active ? C.teal : "none"}
    stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <Circle cx="12" cy="7" r="4" />
  </Svg>;
}
