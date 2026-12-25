import {StyleSheet, View } from 'react-native';
import Title from './components/Title.js'


export default function App() {
  return (
    <View style={styles.testStyle}>
      <Title />
    </View>
  );
}



const styles = StyleSheet.create({
  testStyle: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
