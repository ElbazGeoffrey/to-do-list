
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { useState } from 'react';
import { useFonts, Inter_700Bold } from '@expo-google-fonts/inter';
import { 
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';


// COLORS

const COLORS = {
  background: '#FFFFFF',
  text: '#111111',
  border: '#E5E5E5',
  danger: '#b51414',
};


// TASK COMPONENT

function TaskItem({ task, onDelete }) {
  const translateX = useSharedValue(0);

  const gesture = Gesture.Pan()
    .activeOffsetX(-10)
    .failOffsetY([-10, 10])
    .maxPointers(1)

    .onUpdate(event => {
      translateX.value = Math.min(0, event.translationX);
    })

    .onEnd(() => {
      if (translateX.value < -50) {
        translateX.value = withTiming(
          -1000,
          { duration: 200 },
          finished => {
            if (finished) {
              runOnJS(onDelete)(task.id);
            }
          }
        );
      } else {
        translateX.value = withTiming(0);
      }
    })
    .onFinalize((event, success) => {
      if (!success) {
        translateX.value = withTiming(0);
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View style={styles.taskWrapper}>
      <GestureDetector gesture={gesture}>
        <Animated.View style={animatedStyle}>
          <Text style={styles.task}>{task.text}</Text>
        </Animated.View>
      </GestureDetector>
    </View>
  );
}


// MAIN APP

export default function App() {
  const [taskInput, setTaskInput] = useState('');
  const [tasks, setTasks] = useState([]);

  const [fontsLoaded] = useFonts({ Inter_700Bold });


  // TASK MANAGEMENT

  const addTask = () => {
    const text = taskInput.trim();

    if (!text) return;

    const newTask = {
      id: Date.now().toString(),
      text,
    };

    setTasks(prev => [...prev, newTask]);
    setTaskInput('');
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };


  // INTERFACE

  if (!fontsLoaded) return null;

  return (
    <GestureHandlerRootView style={styles.container}>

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
          pressed && styles.buttonPressed,]}
        onPress={addTask}>
        <Text style={styles.buttonText}>
          stack on the fucking tasks
        </Text>
      </Pressable>

      <ScrollView
        style={styles.taskList}  
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        {tasks.map(task => (
          <TaskItem      
            key={task.id}
            task={task}
            onDelete={deleteTask}/>
        ))}
      </ScrollView>

    </GestureHandlerRootView>
  );
}


// STYLES

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },

  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 30,
    color: COLORS.text,
    marginBottom: 20,
  },

  taskInput: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    color: COLORS.text,
  },

  button: {
    backgroundColor: COLORS.text,
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 8,
    marginTop: 15,
    alignItems: 'center',
  },

  buttonPressed: {
    opacity: 0.6,
  },

  buttonText: {
    color: COLORS.background,
    fontSize: 16,
    fontWeight: '600',
  },

  taskList: {
    flex: 1,
    width: '100%',
    marginTop: 20,
  },

  task: {
    backgroundColor: COLORS.background,
    color: COLORS.text,
    fontSize: 16,
    paddingVertical: 20,
    paddingHorizontal: 15,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },

  taskWrapper: {
  backgroundColor: COLORS.danger,
  overflow: 'hidden',
},

  deleteBackground: {
    width: '100%',
    backgroundColor: COLORS.danger,
    borderRadius: 8,
  },
});

