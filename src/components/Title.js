import { StyleSheet, Text } from "react-native";

const Title = () => {
  return (
    <Text style={styles.title}>Let's fucking do it !</Text>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 32,
    fontWeight: '800',       
    color: '#0A0A0A',       
    letterSpacing: -0.8,   
    lineHeight: 38,       
  },
});

export default Title;
