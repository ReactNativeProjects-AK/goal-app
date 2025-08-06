import { Pressable, StyleSheet, Text, View } from "react-native";

export default function GoalItem({ goal, id, onDelete }) {
  return (
    <View style={styles.goalContainer} key={id}>
      <Pressable
        android_ripple={{ color: "#fff" }}
        style={({ pressed }) => pressed && styles.pressed}
        onPress={onDelete.bind(this, id)}
      >
        <Text style={styles.goalText}>{goal}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  goalContainer: {
    backgroundColor: "#ccc",
    margin: 8,
    borderRadius: 10,
    overflow: "hidden",
  },
  pressed: {
    opacity: 0.5,
  },
  goalText: {
    color: "#000",
    padding: 8,
  },
});
