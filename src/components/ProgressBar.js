import { StyleSheet, View } from "react-native";

export default function ProgressBar({ progress, color = "#2ecc71" }) {
  return (
    <View style={styles.container}>
      <View style={[styles.filler, { width: `${progress}%`, backgroundColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 10,
    width: "100%",
    backgroundColor: "#ecf0f1",
    borderRadius: 5,
    overflow: "hidden",
  },
  filler: {
    height: "100%",
    borderRadius: 5,
  },
});
