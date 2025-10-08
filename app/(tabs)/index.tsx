import { useEffect, useState } from "react";
import { View, Text, TextInput, Button, FlatList, TouchableOpacity, Alert } from "react-native";
import { router } from "expo-router";

export default function HomeScreen() {
  const [usuarios, setUsuarios] = useState([]);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/usuarios")
      .then((res) => res.json())
      .then(setUsuarios)
      .catch((err) => console.error("Erro ao buscar dados:", err));
  }, []);

  const handleSubmit = async () => {
    const novoUsuario = { nome, email, senha };
    try {
      const response = await fetch("http://localhost:3000/usuarios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user: novoUsuario }),
      });

      if (response.ok) {
        const created = await response.json();
        setUsuarios([...usuarios, created]);
        Alert.alert("Sucesso", "Usuário criado com sucesso!");
        router.push({ pathname: "/(tabs)/pagPrincipal", params: { usuarioId: created.id.toString() } })
      }
    } catch (err) {
      console.error("Erro no POST:", err);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const response = await fetch(`http://localhost:3000/usuarios/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        setUsuarios(usuarios.filter((u) => u.id !== id));
      }
    } catch (err) {
      console.error("Erro na exclusão:", err);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#141414", padding: 20 }}>
      <View
        style={{
          backgroundColor: "#000",
          padding: 20,
          borderRadius: 10,
          marginBottom: 30,
        }}
      >
        <Text style={{ color: "#fff", fontSize: 24, marginBottom: 10 }}>Cadastro</Text>

        <TextInput
          placeholder="Usuário"
          placeholderTextColor="#bbb"
          value={nome}
          onChangeText={setNome}
          style={{
            backgroundColor: "#1e1e1e",
            color: "#fff",
            padding: 8,
            marginBottom: 10,
            borderRadius: 5,
          }}
        />

        <TextInput
          placeholder="Email"
          placeholderTextColor="#bbb"
          value={email}
          onChangeText={setEmail}
          style={{
            backgroundColor: "#1e1e1e",
            color: "#fff",
            padding: 8,
            marginBottom: 10,
            borderRadius: 5,
          }}
        />

        <TextInput
          placeholder="Senha"
          placeholderTextColor="#bbb"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry={true}
          style={{
            backgroundColor: "#1e1e1e",
            color: "#fff",
            padding: 8,
            marginBottom: 10,
            borderRadius: 5,
          }}
        />

        <Button title="Cadastrar" color="#bf2727" onPress={handleSubmit} />

        <Text style={{color: "#fff"}}>Já possui conta? <Text style={{color: "#bf2727", paddingTop: 10}} onPress={() => router.push({ pathname: "/(tabs)/loginPage"})}>Entrar</Text></Text>
      </View>

      <Text style={{ color: "#fff", fontSize: 24, marginBottom: 10 }}>Usuários</Text>
      <FlatList
        data={usuarios}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View
            style={{
              backgroundColor: "#fff",
              padding: 10,
              marginBottom: 5,
              borderRadius: 6,
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Text>{`${item.id} - ${item.nome} (${item.email})`}</Text>
            <View style={{ flexDirection: "row", gap: 10 }}>
              <TouchableOpacity
                onPress={() => router.push({ pathname: "/(tabs)/EditPage", params: { id: item.id } })}
                style={{
                  backgroundColor: "#3753cc",
                  padding: 6,
                  borderRadius: 10,
                }}
              >
                <Text style={{ color: "#fff" }}>✏️</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleDelete(item.id)}
                style={{
                  backgroundColor: "#a02020",
                  padding: 6,
                  borderRadius: 10,
                }}
              >
                <Text style={{ color: "#fff" }}>🗑️</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}
