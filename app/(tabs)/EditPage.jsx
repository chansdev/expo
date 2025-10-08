import { useEffect, useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";
import { useLocalSearchParams, router } from "expo-router";

export default function EditPage() {
  const { id } = useLocalSearchParams();
  const [usuario, setUsuario] = useState({ nome: "", email: "" });
  const [novoNome, setNovoNome] = useState("");
  const [novoEmail, setNovoEmail] = useState("");

  useEffect(() => {
    fetch(`http://localhost:3000/usuarios/${id}`)
      .then((res) => res.json())
      .then(setUsuario)
      .catch((err) => console.error("Erro ao buscar usuário:", err));
  }, [id]);

  const handleUpdate = async () => {
    try {
      const response = await fetch(`http://localhost:3000/usuarios/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user: { nome: novoNome, email: novoEmail } }),
      });
      if (response.ok) {
        Alert.alert("Sucesso", "Usuário atualizado!");
        router.back();
      } else {
        Alert.alert("Erro", "Falha ao atualizar usuário!");
      }
    } catch (err) {
      console.error("Erro na requisição PUT:", err);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#141414", padding: 20 }}>
      <Text style={{ color: "#fff", fontSize: 24, marginBottom: 20 }}>Editar Usuário</Text>

      <Text style={{ color: "#fff" }}>Nome atual: {usuario.nome}</Text>
      <TextInput
        placeholder="Novo nome"
        placeholderTextColor="#bbb"
        value={novoNome}
        onChangeText={setNovoNome}
        style={{
          backgroundColor: "#1e1e1e",
          color: "#fff",
          padding: 8,
          marginVertical: 10,
          borderRadius: 5,
        }}
      />

      <Text style={{ color: "#fff" }}>Email atual: {usuario.email}</Text>
      <TextInput
        placeholder="Novo email"
        placeholderTextColor="#bbb"
        value={novoEmail}
        onChangeText={setNovoEmail}
        style={{
          backgroundColor: "#1e1e1e",
          color: "#fff",
          padding: 8,
          marginVertical: 10,
          borderRadius: 5,
        }}
      />

      <Button title="Salvar" color="#bf2727" onPress={handleUpdate} />
    </View>
  );
}
