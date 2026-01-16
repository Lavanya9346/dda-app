import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";
import MapView, { PROVIDER_GOOGLE } from "react-native-maps";
import { Ionicons } from "@expo/vector-icons";

export default function FirstHomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Play your Journey Seamlessly</Text>
      </View>

      <View style={styles.mapContainer}>
        <MapView
          provider={PROVIDER_GOOGLE}
          style={StyleSheet.absoluteFillObject}
          initialRegion={{
            latitude: 20.4141,
            longitude: 72.8324,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          }}
          showsUserLocation={false}
          showsMyLocationButton={false}
        />
      </View>

      <View style={styles.popup}>
        <View style={styles.cardRow}>
          <TouchableOpacity
            style={styles.selfDriveCard}
            onPress={() => navigation.navigate("SelfDriveScreen")}
          >
            <Text style={[styles.cardTitle, styles.selfDriveTitle]}>
              SELF DRIVE
            </Text>
            <Image
              source={require("../assets/selfdrive.png-removebg-preview.png")}
              style={styles.selfDriveImage}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.rideHailingCard}>
            <Text style={[styles.cardTitle, styles.rideHailingTitle]}>
              RIDE HAILING
            </Text>
            <Image
              source={require("../assets/ridehailing.png-removebg-preview.png")}
              style={styles.rideHailingImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.helperText}>
          💡 Select your Source and Destination to begin
        </Text>

         <TouchableOpacity
  style={styles.nextBtn}
  onPress={() => navigation.navigate("SelfDriveScreen")}
>
  <Text style={styles.nextText}>next</Text>
</TouchableOpacity>

      </View>

      <View style={styles.bottomNav}>
        <View style={styles.navItem}>
          <Ionicons name="home" size={22} color="#FFFFFF" />
          <Text style={styles.navText}>Home</Text>
        </View>
        <View style={styles.navItem}>
          <Ionicons name="grid" size={22} color="#FFFFFF" />
          <Text style={styles.navText}>All Services</Text>
        </View>
        <View style={styles.navItem}>
          <Ionicons name="person" size={22} color="#FFFFFF" />
          <Text style={styles.navText}>Profile</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },

  titleContainer: {
    paddingTop: 40,
    paddingBottom: 10,
    alignItems: "center",
  },

  title: { fontSize: 22, fontWeight: "700", color: "#1E1E1E" },

  mapContainer: { flex: 1 },

  popup: {
    position: "absolute",
    bottom: 60,
    width: "100%",
    backgroundColor: "#FFFFFF",
    paddingTop: 16,
    paddingBottom: 14,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    zIndex: 10,
    elevation: 10,

  },

  cardRow: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    paddingHorizontal: 10,
  },

  selfDriveCard: {
    backgroundColor: "#6EBE2A",
    width: "45%",
    height: 120,
    borderRadius: 22,
    paddingTop: 10,
    alignItems: "center",
  },

  rideHailingCard: {
    backgroundColor: "#6EBE2A",
    width: "40%",
    height: 120,
    borderRadius: 22,
    paddingTop: 10,
    alignItems: "center",
  },

  cardTitle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 4,
  },

  selfDriveTitle: {
    fontSize: 25,
    fontWeight: "800",
    marginLeft: -10,
  },

  rideHailingTitle: {
    fontSize: 22,
    fontWeight: "800",
    marginLeft: -6,
  },

  selfDriveImage: {
    width: "95%",
    height: 80,
    marginRight: -65,
    marginTop: -2,
  },

  rideHailingImage: {
    width: "120%",
    height: 95,
    marginLeft: 60,
    marginTop: -2,
  },

  helperText: {
    textAlign: "center",
    color: "#B0B0B0",
    fontSize: 13,
    marginVertical: 8,
  },

  nextBtn: {
    backgroundColor: "#6AA84F",
    paddingVertical: 14,
    marginHorizontal: 30,
    borderRadius: 22,
    alignItems: "center",
  },

  nextText: { fontSize: 17, fontWeight: "700", color: "#FFFFFF" },

  bottomNav: {
    height: 70,
    backgroundColor: "#6AA84F",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },

  navItem: { alignItems: "center" },

  navText: {
    fontSize: 11,
    marginTop: 2,
    color: "#FFFFFF",
    fontWeight: "600",
  },
});
