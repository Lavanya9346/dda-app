import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function PhoneNumberScreen() {
  const [phone, setPhone] = useState("");
  const navigation = useNavigation<any>();

  const onKeyPress = (k: string) => {
    if (k === "del") setPhone((p) => p.slice(0, -1));
    else if (phone.length < 10) setPhone((p) => p + k);
  };

  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      <LinearGradient colors={["#1F6A2D", "#7FD957"]} style={styles.header}>
        <Ionicons name="arrow-back" size={26} color="#fff" style={styles.backIcon} />
        <View style={{ flex: 1 }} />
        <View style={styles.skipPill}>
          <Text style={styles.skipText}>Skip</Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        <Text style={styles.title}>
          Enter your <Text style={styles.boldTitle}>phone number</Text>
        </Text>
        <Text style={styles.title}>to get OTP</Text>

        <View style={styles.inputContainer}>
          <Text style={styles.floatingLabel}>Phone Number</Text>
          <Text style={phone ? styles.inputText : styles.placeholder}>
            +91  {phone || "10-digit mobile number"}
          </Text>
        </View>

        <TouchableOpacity style={styles.otpButton} onPress={() => navigation.navigate("OTPScreen")}>
          <Text style={styles.otpText}>Get OTP</Text>
        </TouchableOpacity>

        <Text style={styles.terms}>
          By clicking, I accept the <Text style={styles.bold}>Terms & Conditions</Text> &{" "}
          <Text style={styles.bold}>Privacy Policy</Text>
        </Text>
      </View>

      <View style={styles.keyboard}>
        {["1","2","3","4","5","6","7","8","9","","0","del"].map((k, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.key, k === "" && styles.emptyKey]}
            onPress={() => k && onKeyPress(k)}
          >
            {k === "del" ? (
              <Ionicons name="backspace-outline" size={22} color="#fff" />
            ) : k !== "" ? (
              <Text style={styles.keyText}>{k}</Text>
            ) : null}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const STATUS_BAR_HEIGHT = Platform.OS === "android" ? StatusBar.currentHeight || 0 : 44;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  header: {
    width: "100%",
    height: 72 + STATUS_BAR_HEIGHT,
    paddingTop: STATUS_BAR_HEIGHT + 14,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },

  backIcon: {
    alignSelf: "flex-start",
    marginTop: 5,   // ⬆ moves arrow up — adjust if needed
  },

  skipPill: {
    borderWidth: 1,
    borderColor: "#FFFFFF",
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 22,
    marginTop: -13,
  },

  skipText: { color: "#FFFFFF", fontSize: 14, fontWeight: "500" },

  content: {
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 14,
  },

  title: {
    fontSize: 25,
    fontWeight: "600",
    color: "#1F1F1F",
    lineHeight: 28,
  },

  boldTitle: { fontWeight: "800" },

  inputContainer: {
    borderWidth: 1.5,
    borderColor: "#2F6E3A",
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 18,
    marginTop: 46,
    position: "relative",
  },

  floatingLabel: {
    position: "absolute",
    top: -9,
    left: 16,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 6,
    fontSize: 12,
    color: "#6CCF8E",
    fontWeight: "500",
  },

  inputText: { fontSize: 16, color: "#1F1F1F" },
  placeholder: { fontSize: 16, color: "#9E9E9E" },

  otpButton: {
    backgroundColor: "#DDF7C9",
    marginTop: 38,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",
  },

  otpText: { fontSize: 18, fontWeight: "600", color: "#2F6E3A" },

  terms: {
    fontSize: 12,
    color: "#6F6F6F",
    marginTop: 14,
    marginBottom: 85,
    textAlign: "center",
  },

  bold: { fontWeight: "600", color: "#5F5F5F" },

  keyboard: {
    backgroundColor: "#DFF6C8",
    paddingHorizontal: 24,
    paddingTop: 16,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  key: {
    width: "30.5%",
    aspectRatio: 1,
    backgroundColor: "#2F6E3A",
    borderRadius: 20,
    marginVertical: 10,
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
  },

  emptyKey: {
    backgroundColor: "transparent",
    elevation: 0,
  },

  keyText: { color: "#FFFFFF", fontSize: 22, fontWeight: "700" },
});
