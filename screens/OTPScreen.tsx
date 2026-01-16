import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export default function OTPScreen({ navigation }: any) {
  const [otp, setOtp] = useState("");
  const HARD_CODED_OTP = "123456";

  const onKeyPress = (k: string) => {
    if (k === "del") setOtp((p) => p.slice(0, -1));
    else if (otp.length < 6) setOtp((p) => p + k);
  };

  const verifyOtp = () => {
    if (otp === HARD_CODED_OTP) navigation.navigate("FirstHomeScreen");
    else alert("Wrong OTP");
  };

  return (
    <View style={styles.container}>
      {/* Edge-to-edge Header */}
      <LinearGradient colors={["#1E2F1E", "#7ED957"]} style={styles.header}>
        <Ionicons name="arrow-back" size={24} color="#fff" />
      </LinearGradient>

      {/* Main Card */}
      <View style={styles.card}>
        <Text style={styles.title}>Enter OTP sent to</Text>
        <Text style={styles.masked}>******5656</Text>

        <View style={styles.otpRow}>
          {Array.from({ length: 6 }).map((_, i) => (
            <View key={i} style={styles.otpBox}>
              <Text style={styles.otpDigit}>{otp[i] || ""}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.continueBtn} onPress={verifyOtp}>
          <Text style={styles.continueText}>CONTINUE</Text>
        </TouchableOpacity>

        <View style={styles.retryRow}>
          <Text style={styles.retryText}>Didn't Receive it? Retry via:</Text>
          <View style={styles.retryOption}>
            <Ionicons name="chatbubble-outline" size={14} color="#355E3B" />
            <Text style={styles.retryGreen}> SMS</Text>
          </View>
          <View style={styles.retryOption}>
            <Ionicons name="call-outline" size={14} color="#355E3B" />
            <Text style={styles.retryGreen}> Call</Text>
          </View>
        </View>
      </View>

      {/* Keyboard */}
      <View style={styles.keyboard}>
        {["1","2","3","4","5","6","7","8","9","","0","del"].map((k, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.key, k === "" && styles.emptyKey]}
            onPress={() => k && k !== "" && onKeyPress(k)}
          >
            {k === "del" ? (
              <Ionicons name="backspace-outline" size={22} color="#000" />
            ) : k !== "" ? (
              <Text style={styles.keyText}>{k}</Text>
            ) : null}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F4FFE8" },

  header: {
    width: "100%",
    height: 92,
    paddingHorizontal: 20,
    paddingVertical: 12,
    justifyContent: "center",
  },

  card: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 24,
    padding: 24,
    alignItems: "center",
  },

  title: { fontSize: 22, fontWeight: "800", color: "#1E1E1E" },

  masked: {
    fontSize: 26,
    fontWeight: "800",
    color: "#000000",
    marginTop: 4,
  },

  otpRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 24,
    marginBottom: 28,
    width: "100%",
  },

  otpBox: {
    width: 52,
    height: 52,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "#A8D5A2",
    alignItems: "center",
    justifyContent: "center",
  },

  otpDigit: { fontSize: 20, fontWeight: "800", color: "#1E1E1E" },

  continueBtn: {
    width: "85%",
    height: 56,
    backgroundColor: "#355E3B",
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
  },

  continueText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 1,
  },

  retryRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    flexWrap: "wrap",
    justifyContent: "center",
  },

  retryText: { fontSize: 13, fontWeight: "800", color: "#7A7A7A" },

  retryOption: { flexDirection: "row", alignItems: "center", marginLeft: 8 },

  retryGreen: { fontSize: 13, fontWeight: "800", color: "#355E3B" },

  keyboard: {
    backgroundColor: "#DFF5C8",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingTop: 24,
    paddingHorizontal: 24,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 55,
  },

  key: {
    width: "30%",
    height: 70,
    backgroundColor: "#355E3B",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 2,
  },

  keyText: { color: "#FFFFFF", fontSize: 24, fontWeight: "800" },

  emptyKey: {
    backgroundColor: "transparent",
    shadowColor: "transparent",
    elevation: 0,
  },
});
