import { View, Text, ScrollView } from "react-native";
import { C } from "../constants/colors";
import { PrimaryBtn } from "../components/PrimaryBtn";
import { BackBtn } from "../components/BackBtn";

function LSection({ title, children }: { title: string; children: string }) {
  return (
    <View style={{ marginTop: 18 }}>
      <Text style={{ fontWeight: "700", color: C.text, fontSize: 13, marginBottom: 4 }}>{title}</Text>
      <Text style={{ color: C.sub, lineHeight: 22, fontSize: 12.5 }}>{children}</Text>
    </View>
  );
}

function TermsContent() {
  return (
    <>
      <Text style={{ fontWeight: "700", color: C.text, fontSize: 13, marginBottom: 8 }}>
        Effective Date: January 1, 2025
      </Text>
      <Text style={{ color: C.sub, lineHeight: 22, fontSize: 12.5 }}>
        Welcome to Pili App. By accessing or using our application, you agree to be bound by these Terms and Conditions.
      </Text>
      <LSection title="1. Acceptance of Terms">By creating an account or using any feature of Pili App, you confirm that you are at least 18 years old and agree to comply with these terms.</LSection>
      <LSection title="2. Account Registration">You must provide accurate and complete information when registering. You are responsible for maintaining the confidentiality of your account credentials.</LSection>
      <LSection title="3. Use of the Service">Pili App grants you a non-exclusive, revocable license for personal, non-commercial use. You agree not to reverse engineer the app, use the service for unlawful purposes, or attempt unauthorized access.</LSection>
      <LSection title="4. Privacy">Your use of Pili App is governed by our Privacy Policy, incorporated into these Terms by reference.</LSection>
      <LSection title="5. Intellectual Property">All content, trademarks, and data on this application are the property of Pili App and its licensors. Unauthorized use is prohibited.</LSection>
      <LSection title="6. Disclaimers">The service is provided "as is" without warranties of any kind. Pili App does not guarantee uninterrupted or error-free operation.</LSection>
      <LSection title="7. Limitation of Liability">To the maximum extent permitted by law, Pili App shall not be liable for any indirect, incidental, or consequential damages arising from your use of the service.</LSection>
      <LSection title="8. Changes to Terms">We may update these Terms at any time. Continued use of the app after changes constitutes acceptance of the new terms.</LSection>
      <LSection title="9. Governing Law">These Terms shall be governed by the laws of the Republic of the Philippines. Disputes shall be resolved in the courts of Makati City.</LSection>
      <LSection title="10. Contact Us">For questions about these Terms, contact us at legal@piliapp.ph.</LSection>
    </>
  );
}

function PrivacyContent() {
  return (
    <>
      <Text style={{ fontWeight: "700", color: C.text, fontSize: 13, marginBottom: 8 }}>
        Effective Date: January 1, 2025
      </Text>
      <Text style={{ color: C.sub, lineHeight: 22, fontSize: 12.5 }}>
        Pili App respects your privacy. This policy explains how we collect, use, and protect your information under the Data Privacy Act of 2012 (RA 10173).
      </Text>
      <LSection title="1. Information We Collect">We collect: personal identification (name, date of birth, age); contact info (phone, email); encrypted credentials; and anonymous usage/device data.</LSection>
      <LSection title="2. How We Use Your Information">Your data is used to create and manage your account, verify identity via OTP, provide and improve our services, and comply with legal obligations.</LSection>
      <LSection title="3. Data Sharing">We do not sell your data. We share it only with trusted service providers under confidentiality agreements or when required by law.</LSection>
      <LSection title="4. Data Security">We use encryption, secure servers, and access controls. No transmission method is 100% secure, but we strive to protect your data.</LSection>
      <LSection title="5. Data Retention">We retain data as long as your account is active or as needed to provide services. You may request deletion at any time.</LSection>
      <LSection title="6. Your Rights">Under RA 10173, you have the right to access, correct, object to, or request erasure of your data. Contact privacy@piliapp.ph.</LSection>
      <LSection title="7. Cookies & Analytics">We use analytics tools to understand usage patterns. No personally identifiable information is included in analytics data.</LSection>
      <LSection title="8. Children's Privacy">Our service is not directed to individuals under 18. We do not knowingly collect data from minors.</LSection>
      <LSection title="9. Changes to This Policy">We will notify you of significant changes via email or in-app notification.</LSection>
      <LSection title="10. Contact">Direct privacy concerns to our Data Protection Officer at privacy@piliapp.ph.</LSection>
    </>
  );
}

interface LegalScreenProps {
  variant: "terms" | "privacy";
  onBack: () => void;
}

export function LegalScreen({ variant, onBack }: LegalScreenProps) {
  const title = variant === "terms" ? "Terms and Conditions" : "Privacy Policy";
  return (
    <View style={{ flex: 1, backgroundColor: C.white }}>
      <View style={{ paddingHorizontal: 24, paddingTop: 16 }}>
        <BackBtn onBack={onBack} />
        <Text style={{ fontSize: 18, fontWeight: "700", color: C.text, marginTop: 14 }}>{title}</Text>
        <View style={{ height: 3, width: 40, backgroundColor: C.teal, borderRadius: 2, marginTop: 8 }} />
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 24 }}>
        {variant === "terms" ? <TermsContent /> : <PrivacyContent />}
        <View style={{ height: 16 }} />
      </ScrollView>

      <View style={{ padding: 16, paddingBottom: 24, borderTopWidth: 1, borderTopColor: "#F1F5F9" }}>
        <PrimaryBtn label="I Understand" onPress={onBack} />
      </View>
    </View>
  );
}
