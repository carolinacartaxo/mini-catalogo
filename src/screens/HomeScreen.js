import { View, Text, FlatList, StyleSheet } from "react-native";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mini Catálogo</Text>
      <Text style={styles.subtitle}>Escolha um produto para ver os detalhes.</Text>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => navigation.navigate("Detalhes", { product: item })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#222222",
  },
  subtitle: {
    fontSize: 14,
    color: "#666666",
    marginTop: 6,
    marginBottom: 16,
  },
  listContent: {
    paddingBottom: 20,
  },
});
