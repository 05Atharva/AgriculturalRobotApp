import { StyleSheet, Text, View } from "react-native";

export default function CardInfo({ title, value, unit, color = "#2ecc71" }) {
  return (
    <View style={styles.card}>
      <Text style={[styles.value, { color }]}>{value}{unit}</Text>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 5,
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  value: { fontSize: 18, fontWeight: "bold" },
  title: { color: "gray", marginTop: 5 },
});
