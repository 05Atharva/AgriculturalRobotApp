import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function DashboardScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>AgroBot Field Manager</Text>
      <Text style={styles.subtitle}>Autonomous Farming Assistant</Text>

      {/* Live Map */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Live Field Map</Text>
        <View style={styles.mapBox}>
          <Text>🚜 AgroBot</Text>
        </View>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>83%</Text>
          <Text>Battery</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>1273</Text>
          <Text>Seeds</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>2.3 ha</Text>
          <Text>Area</Text>
        </View>
      </View>

      {/* Current Status */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Current Status</Text>
        <Text>Task: Seed Planting - Row 7</Text>
        <Text>Speed: 3.2 km/h</Text>
        <Text>Est. Completion: 2:30 PM</Text>
      </View>

      {/* Buttons */}
      <View style={styles.buttonRow}>
        <TouchableOpacity style={[styles.button, { backgroundColor: "#f39c12" }]}>
          <Text style={styles.buttonText}>Pause Mission</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, { backgroundColor: "#e74c3c" }]}>
          <Text style={styles.buttonText}>Emergency Stop</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "bold" },
  subtitle: { color: "gray", marginBottom: 10 },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    marginVertical: 8,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  cardTitle: { fontWeight: "bold", marginBottom: 5 },
  mapBox: {
    backgroundColor: "#ecf0f1",
    padding: 40,
    alignItems: "center",
    borderRadius: 8,
  },
  statsRow: { flexDirection: "row", justifyContent: "space-between", marginVertical: 10 },
  statCard: {
    flex: 1,
    backgroundColor: "#fff",
    marginHorizontal: 5,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  statValue: { fontSize: 18, fontWeight: "bold" },
  buttonRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 15 },
  button: { flex: 1, padding: 12, borderRadius: 8, marginHorizontal: 5 },
  buttonText: { color: "#fff", fontWeight: "bold", textAlign: "center" },
});
