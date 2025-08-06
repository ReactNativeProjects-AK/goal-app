import { useState } from "react";
import {
  Button,
  Image,
  Modal,
  StyleSheet,
  TextInput,
  View,
} from "react-native";

export default function GoalInput({
  addGoalHandler,
  closeModal,
  addGoalModalVisible,
}) {
  const [goalInput, setGoalInput] = useState("");

  const goalInputHandler = (inputValue) => {
    setGoalInput(inputValue);
  };

  const handleAddGoal = () => {
    addGoalHandler(goalInput);
    setGoalInput("");
    closeModal();
  };

  return (
    <Modal visible={addGoalModalVisible}>
      <View style={styles.modalContainer}>
        <Image source={require("../assets/goal.png")} style={styles.image} />
        <TextInput
          placeholder="Enter your goal"
          value={goalInput}
          onChangeText={goalInputHandler}
          style={styles.textInput}
        />
        <View style={styles.buttonContainer}>
          <View style={styles.buttonWrapper}>
            <Button title="Cancel" onPress={closeModal} />
          </View>
          <View style={styles.buttonWrapper}>
            <Button title="Add Goal" onPress={handleAddGoal} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000",
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
    width: "80%",
    backgroundColor: "lightgrey",
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 10,
    justifyContent: "space-between",
  },
  buttonWrapper: {
    width: "40%",
    borderRadius: 10,
    overflow: "hidden",
  },
  image: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },
});
