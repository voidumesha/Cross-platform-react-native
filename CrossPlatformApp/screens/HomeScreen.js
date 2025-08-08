import React from "react";
import { View, Text, Button, StyleSheet, ImageBackground, PixelRatio } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <ImageBackground
      source={require("../assets/dashboard_bg.jpg")}
      style={styles.background}
    >
      <View style={styles.container}>
        <Text style={styles.title}>Welcome to the App!</Text>
        <Button
          title="Go to Profile"
          onPress={() => navigation.navigate("Profile")}
          style={styles.button}
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1,
    width: '100%', 
    height: '100%'
  },
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20, color: "#fff" },
  
});
