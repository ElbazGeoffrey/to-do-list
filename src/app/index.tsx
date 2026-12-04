import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { useState } from 'react';
import { useFonts, Inter_700Bold } from '@expo-google-fonts/inter';

export default function App() {
  const [taskInput, setTaskInput] = useState('');
  const [tasks, setTasks] = useState([]);

  const [fontsLoaded] = useFonts({
    Inter_700Bold,
  });

  const addTask = () => {
    if (!taskInput.trim()) return;

    setTasks(prev => [...prev, taskInput.trim()]);
    setTaskInput('');
  };

  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Let's fucking do it !
      </Text>

      <TextInput
        style={styles.taskInput}
        placeholder="what the fuck do you wanna do"
        value={taskInput}
        onChangeText={setTaskInput}
        onSubmitEditing={addTask}
      />

      <Pressable 
        style={({ pressed }) => [
          styles.button,
          { opacity: pressed ? 0.6 : 1 }
        ]}onPress={addTask}>
        <Text style={styles.buttonText}>stack on the fucking tasks</Text>
      </Pressable>

      <View style={styles.taskList}>
        {tasks.map((task, index) => (
          <Text key={index} style={styles.task}>
            {task}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },

  title: {
    fontFamily: 'Inter_700Bold',
    color: '#111111',
    fontSize: 30,
    marginBottom: 20,
  },

  taskInput: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#111111',
  },

  taskList: {
    width: '100%',
    marginTop: 20,
  },


  button: {
    backgroundColor: '#111111',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 8,
    marginTop: 15,
    alignItems: 'center',
  },

  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },

  task: {
    fontSize: 16,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
});

