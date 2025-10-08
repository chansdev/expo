import { useState } from "react";
import { View, Text, TextInput, Button, FlatList, TouchableOpacity, Alert } from "react-native";
import { router } from "expo-router";

export default function loginPage() {
    const [ nome, setNome] = useState("");
    const [ email, setEmail] = useState("");
    const [ senha, setSenha ] = useState("");
    const [ login, setLogin ] = useState(false);

    const handleLogin = async () => {
        try {
          const response = await fetch("http://127.0.0.1:3000/usuarios");
          const usuarios = await response.json();
      
          const usuarioEncontrado = usuarios.find(
            (u) => u.email === email && u.senha === senha
          );
      
          if (usuarioEncontrado) {
            Alert.alert("Login", `Bem-vindo(a), ${usuarioEncontrado.nome}!`);
            setLogin(true);
            router.push({
                pathname: "/(tabs)/pagPrincipal",
                params: {
                  id: usuarioEncontrado.id.toString()
                },
              });
          } else {
            Alert.alert("Erro", "Email ou senha inválidos!");
          }
        } catch (err) {
          Alert.alert("Erro ao verificar login:", err);
          Alert.alert("Erro", "Não foi possível realizar o login.");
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
            <Text style={{ color: "#fff", fontSize: 24, marginBottom: 10 }}>Entrar</Text>
    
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
    
            <Button title="Entrar" color="#bf2727" onPress={handleLogin} />
            <Text style={{color: "#fff"}}>Não possui conta? <Text style={{color: "#bf2727", paddingTop: 10}} onPress={() => router.push({ pathname: "/(tabs)/"})}>Cadastrar</Text></Text>
            </View>
        </View>
    );
};