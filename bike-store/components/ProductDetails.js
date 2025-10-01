import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

export default function ProductDetailScreen({ route, navigation }) {
  const { product } = route.params;

  const discountPrice = product.price;
  const originalPrice = product.originalPrice;
  const discountPercent = Math.round(
    ((originalPrice - discountPrice) / originalPrice) * 100
  );

  return (
    <View style={styles.container}>
      <Image source={{ uri: product.img }} style={styles.image} />

      <Text style={styles.name}>{product.name}</Text>

      <View style={styles.priceContainer}>
        <Text style={styles.discountPrice}>${discountPrice}</Text>
        <Text style={styles.originalPrice}>${originalPrice}</Text>
        <Text style={styles.discountTag}>-10%</Text>
      </View>

      <Text style={styles.desc}>
        Đây là chiếc xe đạp {product.name} thuộc loại {product.category}.
      </Text>

      <TouchableOpacity style={styles.addButton}>
        <Text style={styles.addButtonText}>Add to card</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>Quay lại</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
    alignItems: "center",
  },
  image: {
    width: 280,
    height: 220,
    resizeMode: "contain",
    marginBottom: 20,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  discountPrice: {
    fontSize: 22,
    fontWeight: "bold",
    color: "red",
    marginRight: 10,
  },
  originalPrice: {
    fontSize: 18,
    color: "#888",
    textDecorationLine: "line-through",
    marginRight: 10,
  },
  discountTag: {
    fontSize: 16,
    color: "green",
    fontWeight: "bold",
  },
  desc: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30,
    paddingHorizontal: 10,
    color: "#555",
  },
  addButton: {
    backgroundColor: "red",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginBottom: 15,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  backButton: {
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 8,
    backgroundColor: "#555",
  },
  backButtonText: {
    color: "#fff",
    fontSize: 14,
  },
});
