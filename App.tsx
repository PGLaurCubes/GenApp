/**
 * Pili App — React Native / Expo entry point
 *
 * Required installs before running:
 *   npx expo install react-native-svg
 *   npx expo install expo-linear-gradient
 *   npx expo install react-native-safe-area-context
 *   npx expo install react-native-screens
 */
import { useState } from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

import type { Screen, UserRecord } from "./src/types";
import { SplashScreen } from "./src/screens/SplashScreen";
import { AnimatingScreen } from "./src/screens/AnimatingScreen";
import { LoginScreen } from "./src/screens/LoginScreen";
import { WelcomeBackScreen } from "./src/screens/WelcomeBackScreen";
import { RegisterInfoScreen } from "./src/screens/RegisterInfoScreen";
import { OtpScreen } from "./src/screens/OtpScreen";
import { ForgotPasswordScreen } from "./src/screens/ForgotPasswordScreen";
import { CreatePasswordScreen } from "./src/screens/CreatePasswordScreen";
import { HomeScreen } from "./src/screens/HomeScreen";
import { UnderConstructionScreen } from "./src/screens/UnderConstructionScreen";
import { LegalScreen } from "./src/screens/LegalScreen";

export default function App() {
  const [screen, setScreen] = useState<Screen>("splash");
  const [legalReturn, setLegalReturn] = useState<Screen>("login");
  const [activeFeature, setActiveFeature] = useState("");

  const [users, setUsers] = useState<UserRecord[]>([]);
  const [loginPhone, setLoginPhone] = useState("");
  const [forgotPhone, setForgotPhone] = useState("");

  const go = (s: Screen) => setScreen(s);

  const isPhoneRegistered = (phone: string) => users.some((u) => u.phone === phone);

  const openLegal = (variant: "terms" | "privacy") => {
    setLegalReturn(screen);
    go(variant);
  };

  const openFeature = (name: string) => {
    setActiveFeature(name);
    go("under-construction");
  };

  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>

        {screen === "splash" && (
          <SplashScreen onStart={() => go("animating")} />
        )}

        {screen === "animating" && (
          <AnimatingScreen onDone={() => go("login")} />
        )}

        {screen === "login" && (
          <LoginScreen
            onContinue={(phone) => { setLoginPhone(phone); go("welcome-back"); }}
            onRegister={() => go("register-info")}
            onTerms={() => openLegal("terms")}
            onPrivacy={() => openLegal("privacy")}
          />
        )}

        {screen === "welcome-back" && (
          <WelcomeBackScreen
            phone={loginPhone}
            onBack={() => go("login")}
            onSuccess={() => go("home")}
            onForgot={() => go("forgot-password")}
          />
        )}

        {screen === "register-info" && (
          <RegisterInfoScreen
            onBack={() => go("login")}
            onNext={(phone, password) => {
              setUsers((prev) => [...prev, { phone, password }]);
              setLoginPhone(phone);
              go("register-otp");
            }}
            isPhoneRegistered={isPhoneRegistered}
            onGoToLogin={() => go("login")}
          />
        )}

        {screen === "register-otp" && (
          <OtpScreen
            phone={loginPhone}
            onBack={() => go("register-info")}
            onDone={() => go("home")}
            title="Input 6-digit code"
          />
        )}

        {screen === "forgot-password" && (
          <ForgotPasswordScreen
            onBack={() => go("welcome-back")}
            onNext={(phone) => { setForgotPhone(phone); go("forgot-otp"); }}
          />
        )}

        {screen === "forgot-otp" && (
          <OtpScreen
            phone={forgotPhone}
            onBack={() => go("forgot-password")}
            onDone={() => go("forgot-create-password")}
            title="Input 6-digit code"
          />
        )}

        {screen === "forgot-create-password" && (
          <CreatePasswordScreen
            onBack={() => go("forgot-otp")}
            onReset={() => go("login")}
          />
        )}

        {screen === "home" && (
          <HomeScreen onLogout={() => go("login")} onFeature={openFeature} />
        )}

        {screen === "under-construction" && (
          <UnderConstructionScreen featureName={activeFeature} onBack={() => go("home")} />
        )}

        {(screen === "terms" || screen === "privacy") && (
          <LegalScreen variant={screen} onBack={() => go(legalReturn)} />
        )}

      </SafeAreaView>
    </SafeAreaProvider>
  );
}
