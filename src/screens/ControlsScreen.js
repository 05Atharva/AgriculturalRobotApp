import { Slider, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ControlsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Manual Control</Text>
      <Text style={styles.subtitle}>Use directional controls to guide AgroBot</Text>

      {/* Arrows */}
      <View style={styles.dpad}>
        <TouchableOpacity style={styles.arrow}><Text>⬆️</Text></TouchableOpacity>
        <View style={styles.row}>
          <TouchableOpacity style={styles.arrow}><Text>⬅️</Text></TouchableOpacity>
          <View style={styles.center}></View>
          <TouchableOpacity style={styles.arrow}><Text>➡️</Text></TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.arrow}><Text>⬇️</Text></TouchableOpacity>
      </View>

      {/* Speed Control */}
      <View style={styles.card}>
        <Text>Speed Control</Text>
        <Slider minimumValue={0} maximumValue={10} step={0.5} value={5} />
        <Text>Current: 5.0 km/h</Text>
      </View>

      {/* Emergency Stop */}
      <TouchableOpacity style={styles.stopButton}>
        <Text style={styles.stopText}>EMERGENCY STOP</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "bold" },
  subtitle: { color: "gray", marginBottom: 15 },
  dpad: { alignItems: "center", marginVertical: 20 },
  row: { flexDirection: "row", alignItems: "center" },
  arrow: { padding: 20 },
  center: { width: 40, height: 40 },
  card: { padding: 15, backgroundColor: "#fff", borderRadius: 10, marginVertical: 10 },
  stopButton: { backgroundColor: "#e74c3c", padding: 15, borderRadius: 8, marginTop: 20 },
  stopText: { color: "#fff", fontWeight: "bold", textAlign: "center" },
});
