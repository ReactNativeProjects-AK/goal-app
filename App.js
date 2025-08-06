import { StatusBar } from "expo-status-bar";
import { Button, FlatList, StyleSheet, Text, View } from "react-native";
import { useState } from "react";
import GoalInput from "./components/GoalInput";
import GoalItem from "./components/GoalItem";

export default function App() {
  const [goalList, setGoalList] = useState([]);
  const [addGoalModalVisible, setAddGoalModalVisible] = useState(false);

  const addGoalHandler = (goalInput) => {
    setGoalList((prevGoals) => [
      ...prevGoals,
      {
        id: Math.random().toString(),
        value: goalInput,
      },
    ]);
  };

  const closeModal = () => {
    setAddGoalModalVisible(false);
  };

  const deleteGoalHandler = (id) => {
    setGoalList((prevGoals) => prevGoals.filter((goal) => goal.id !== id));
  };

  return (
    <>
      <StatusBar style="light" />
      <View style={styles.container}>
        <View style={styles.addGoalContainer}>
          <Button
            title="Add New Goal"
            onPress={() => setAddGoalModalVisible(true)}
          />
          <GoalInput
            addGoalHandler={addGoalHandler}
            closeModal={closeModal}
            addGoalModalVisible={addGoalModalVisible}
          />
        </View>
        <View style={styles.goalsContainer}>
          <FlatList
            data={goalList}
            renderItem={(itemData) => (
              <GoalItem
                goal={itemData.item.value}
                id={itemData.item.id}
                onDelete={deleteGoalHandler}
              />
            )}
            keyExtractor={(item, index) => item.id}
          />
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    padding: 16,
  },
  addGoalContainer: {
    marginTop: 50,
    height: 50,
  },
  goalsContainer: {
    flex: 10,
    padding: 16,
    justifyContent: "flex-start",
  },
});
