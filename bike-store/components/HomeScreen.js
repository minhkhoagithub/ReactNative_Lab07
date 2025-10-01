
import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        A premium online store for sports and their stylish choice
      </Text>

      <View style={styles.imageBox}>
        <Image
          source={{
            uri: "https://res.cloudinary.com/dzc1s5foz/image/upload/v1759277052/bifour_-removebg-preview_sdgs1k.png",
          }}
          style={styles.productImage}
          resizeMode="contain"
        />
      </View>

      <Text style={styles.shopName}>POWER BIKE SHOP</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Products")}
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  header: { fontSize: 16, textAlign: "center", marginBottom: 20 },
  imageBox: { backgroundColor: "#ffecec", padding: 15, borderRadius: 15, marginBottom: 20 },
  productImage: { width: 250, height: 200 },
  shopName: { fontSize: 20, fontWeight: "bold", marginBottom: 30 },
  button: { backgroundColor: "#ff4040", paddingVertical: 15, paddingHorizontal: 50, borderRadius: 30 },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});
