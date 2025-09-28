import { useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { Formulario } from "../components/formulario";
import { Tarefa } from "../components/tarefa";
type Task = {
  id: number;
  text: string;
  done: boolean;
};

export default function Index() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskText, setNewTaskText] = useState("");

  function handleAddTask() {
    if (newTaskText.trim() === "") {
      return;
    }
    const newTask = { id: Date.now(), text: newTaskText, done: false };
    setTasks(prevTasks => [...prevTasks, newTask]);
    setNewTaskText("");
  }

  function handleToggleTask(id: number) {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  }

  function handleDeleteTask(id: number) {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  }

  return (
    <View style={styles.container}>
      <Formulario
        tarefa={newTaskText}
        setTarefa={setNewTaskText}
        adicionarTarefa={handleAddTask}
      />

      <FlatList
        data={tasks}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <Tarefa
            item={item}
            onToggle={() => handleToggleTask(item.id)}
            onDelete={() => handleDeleteTask(item.id)}
          />
        )}
        ListEmptyComponent={() => (
          <View style={styles.emptyList}>
            <Text style={styles.emptyListText}>
              você ainda nao tem tarefas cadastradas
            </Text>
            <Text style={styles.emptyListSubText}>
              crie uma tarefa para comecar
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1A',
    padding: 24,
  },
  emptyList: {
    alignItems: 'center',
    paddingTop: 48,
    borderTopWidth: 1,
    borderColor: '#333333',
  },
  emptyListText: {
    color: '#808080',
    fontWeight: 'bold',
    fontSize: 14,
  },
  emptyListSubText: {
    color: '#808080',
    fontSize: 14,
  }
});