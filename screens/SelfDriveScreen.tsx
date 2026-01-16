import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export default function SelfDriveScreen() {
  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#000" barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>SELF DRIVE</Text>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingBottom: 340, paddingHorizontal: 16 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Search */}
        <View style={styles.searchBar}>
          <Ionicons name="menu" size={22} color="#6BCF2A" />
          <Text style={styles.searchText}>Search text</Text>
          <Ionicons name="search" size={22} color="#6BCF2A" />
        </View>

        {/* Filters */}
        <View style={styles.filterRow}>
          <LinearGradient colors={["#6BCF2A", "#4CAF50"]} style={styles.filterBtn}>
            <Text style={styles.filterText}>Standard</Text>
          </LinearGradient>
          <View style={styles.filterBtnOutline}>
            <Text style={styles.filterOutlineText}>Premium</Text>
          </View>
        </View>

        {/* Cars Grid */}
        <View style={styles.carsGrid}>
          {[
            { name: "Maruti Suzuki Ertiga", price: "₹ 240/hr" },
            { name: "Maruti Suzuki Dzire", price: "₹ 220/hr" },
            { name: "Maruti Suzuki WagonR", price: "₹ 190/hr" },
            { name: "Maruti Suzuki Swift", price: "₹ 210/hr" },
            { name: "Maruti Suzuki Baleno", price: "₹ 260/hr" },
            { name: "Maruti Suzuki Brezza", price: "₹ 280/hr" },
          ].map((car, i) => (
            <View key={i} style={styles.carCard}>
              <View style={styles.carImage} />
              <Text style={styles.carName}>{car.name}</Text>
              <View style={styles.priceRow}>
                <View style={styles.pricePill}>
                  <Text style={styles.priceText}>{car.price}</Text>
                </View>
                <View style={styles.starRow}>
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Ionicons key={s} name="star" size={12} color="#FFC107" />
                  ))}
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* FIXED BOOKING UI */}
      <View style={styles.bookingWrapper}>
        <View style={styles.bookingCard}>

          {/* FROM */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Ionicons name="location" size={16} color="#6BCF2A" />
              <Text style={styles.cardTitle}>From</Text>
            </View>

            <View style={styles.locationRow}>
              <Ionicons name="location-sharp" size={14} color="#6BCF2A" />
              <Text style={styles.locationText}>Current Location</Text>
              <LinearGradient colors={["#6BCF2A", "#7ED957"]} style={styles.currentBtn}>
                <Ionicons name="time" size={12} color="#fff" />
                <Text style={styles.currentText}>Current</Text>
              </LinearGradient>
            </View>

            <Text style={styles.dateLabel}>Date / Time</Text>
            <View style={styles.chipRow}>
              <View style={styles.chip}><Text style={styles.chipText}>Apr 1, 2025</Text></View>
              <View style={styles.chip}><Text style={styles.chipText}>9:41 AM</Text></View>
            </View>
          </View>

          {/* TO */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Ionicons name="location" size={16} color="#6BCF2A" />
              <Text style={styles.cardTitle}>To</Text>
            </View>

            <View style={styles.locationRow}>
              <Ionicons name="location-sharp" size={14} color="#6BCF2A" />
              <Text style={styles.locationPlaceholder}>Select Destination</Text>
            </View>

            <Text style={styles.dateLabel}>Date / Time</Text>
            <View style={styles.chipRow}>
              <View style={styles.chip}><Text style={styles.chipText}>Apr 1, 2025</Text></View>
              <View style={styles.chip}><Text style={styles.chipText}>9:41 AM</Text></View>
            </View>
          </View>

          <LinearGradient colors={["#2E7D32", "#7ED957"]} style={styles.bookBtn}>
            <Text style={styles.bookText}>BOOK NOW</Text>
          </LinearGradient>

        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0F0F0F" },

  header: {
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000",
  },
  headerTitle: { color: "#fff", fontSize: 18, fontWeight: "600",paddingTop: 40 },

  searchBar: {
    backgroundColor: "#fff",
    borderRadius: 30,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    height: 50,
    marginTop: 16,
  },
  searchText: { flex: 1, marginLeft: 10, color: "#6BCF2A" },

  filterRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 14,
    gap: 10,
  },
  filterBtn: {
    paddingHorizontal: 26,
    paddingVertical: 10,
    borderRadius: 30,
  },
  filterText: { color: "#fff", fontWeight: "600" },
  filterBtnOutline: {
    paddingHorizontal: 26,
    paddingVertical: 10,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#6BCF2A",
  },
  filterOutlineText: { color: "#6BCF2A", fontWeight: "600" },

  carsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 12,
  },

  carCard: {
    width: "31%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 8,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },

  carImage: {
    height: 70,
    backgroundColor: "#DDD",
    borderRadius: 12,
    marginBottom: 6,
  },

  carName: {
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 4,
  },

  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  pricePill: {
    backgroundColor: "#6BCF2A",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },

  priceText: {
    fontSize: 11,
    color: "#fff",
    fontWeight: "700",
  },

  starRow: {
    flexDirection: "row",
  },

  bookingWrapper: {
    position: "absolute",
    left: 12,
    right: 12,
    bottom: 12,
  },

  bookingCard: {
    backgroundColor: "#fff",
    borderRadius: 28,
    padding: 14,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 12,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 22,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E6E6E6",
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 8,
  },

  cardTitle: {
    fontSize: 14,
    fontWeight: "600",
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F3F3",
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },

  locationText: {
    flex: 1,
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 6,
  },

  locationPlaceholder: {
    flex: 1,
    fontSize: 14,
    color: "#AAA",
    marginLeft: 6,
  },

  currentBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 4,
  },

  currentText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "700",
  },

  dateLabel: {
    fontSize: 13,
    color: "#666",
    marginTop: 10,
    marginBottom: 6,
  },

  chipRow: {
    flexDirection: "row",
    gap: 10,
  },

  chip: {
    backgroundColor: "#EFEFEF",
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },

  chipText: {
    fontSize: 12,
    color: "#444",
  },

  bookBtn: {
    height: 58,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 4,
  },

  bookText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: 1,
  },
});
