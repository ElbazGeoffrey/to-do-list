import {StyleSheet, View} from 'react-native';
import Title from './components/Title.js';
import Input from './components/Input.js';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';
import { useState } from 'react';


export default function App() {
  const [text, onChangeText] = useState('');

  return (
    
    //safe-area able react to know wher the phone screan actually starts
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        
        <View style={styles.header}><Title style={styles.Title}/></View>

        <View style={styles.inputArea}>
        <Input text={text} onChangeText={onChangeText} />

        </View>

      </SafeAreaView>
    </SafeAreaProvider>
  );
}


const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 20,
  },
  header: {
    marginBottom: 20,
  },
  inputArea: {
    width: '100%',
  },
});
