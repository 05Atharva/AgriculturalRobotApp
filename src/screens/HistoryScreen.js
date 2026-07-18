import { FlatList, StyleSheet, Text, View } from "react-native";

const missions = [
  { id: "1", date: "2024-09-18", seeds: 892, area: "1.8 ha", duration: "2h 15m" },
  { id: "2", date: "2024-09-17", seeds: 1456, area: "2.9 ha", duration: "3h 42m" },
  { id: "3", date: "2024-09-16", seeds: 673, area: "1.3 ha", duration: "1h 58m" },
];

export default function HistoryScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mission History</Text>

      <FlatList
        data={missions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text>Date: {item.date}</Text>
            <Text>Seeds: {item.seeds}</Text>
            <Text>Area: {item.area}</Text>
            <Text>Duration: {item.duration}</Text>
            <Text>Status: ✅ Completed</Text>
          </View>
        )}
      />

      <View style={styles.card}>
        <Text style={{ fontWeight: "bold" }}>This Month’s Summary</Text>
        <Text>Total Seeds: 3,021</Text>
        <Text>Area Covered: 6.0 ha</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    marginVertical: 8,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
});
