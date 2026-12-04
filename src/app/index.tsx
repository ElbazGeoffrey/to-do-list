import { View, Text, Button, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [compteur, setCompteur] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>What the fuck do I have to do today</Text>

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
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  titre: {
    fontSize: 20,

    marginBottom: 20,
  },
});

