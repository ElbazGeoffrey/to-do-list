import {StyleSheet} from 'react-native';
import Title from './components/Title.js';
import Input from './components/Input.js';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';
import { useState } from 'react';


export default function App() {
  const [text, onChangeText] = useState('');

  return (
    //safe-area able react to know wher the phone screan actually starts
    <SafeAreaProvider>
      <SafeAreaView style={styles.testStyle}>
        <Title style={styles.Title}/>
        <Input text={text} onChangeText={onChangeText} />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}


const styles = StyleSheet.create({
});
