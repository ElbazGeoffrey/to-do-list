import { View, Text, Button, StyleSheet } from 'react-native';
import { useState } from 'react';
import { Inter_700Bold } from '@expo-google-fonts/inter/700Bold';

export default function App() {
  const [compteur, setCompteur] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Let's fucking do it</Text>

      <Text>Compteur : {compteur}</Text>

      <Button
        title="Clique ici"
        onPress={() => setCompteur(compteur + 1)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 40,
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  title: {
    fontFamily: 'Inter_700Bold',
    color: '#111111',
    fontSize: 30,
    alignSelf: 'flex-start',
    marginTop:15,
    marginBottom: 20,
    marginLeft: 15,
  },
});

