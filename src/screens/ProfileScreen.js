import { View, Text, StyleSheet } from "react-native";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Nome</Text>
        <Text style={styles.value}>Seu nome aqui</Text>

        <Text style={styles.label}>Curso</Text>
        <Text style={styles.value}>Programação para Dispositivos Móveis</Text>

        <Text style={styles.label}>Projeto</Text>
        <Text style={styles.value}>Mini Catálogo</Text>
      </View>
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
    fontSize: 28,
    fontWeight: "bold",
    color: "#222222",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#dddddd",
  },
  label: {
    fontSize: 13,
    color: "#666666",
    marginTop: 8,
  },
  value: {
    fontSize: 17,
    color: "#222222",
    fontWeight: "600",
    marginTop: 4,
  },
});
