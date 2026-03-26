import { View, Text, Image, Pressable, StyleSheet } from "react-native";

export default function ProductCard({ product, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>R$ {product.price.toFixed(2)}</Text>
        <Text style={styles.buttonText}>Ver detalhes</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#dddddd",
  },
  image: {
    width: "100%",
    height: 180,
  },
  info: {
    padding: 14,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#222222",
    marginBottom: 6,
  },
  price: {
    fontSize: 16,
    color: "#2563eb",
    marginBottom: 10,
  },
  buttonText: {
    color: "#444444",
    fontWeight: "600",
  },
});
