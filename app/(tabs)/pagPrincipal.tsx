import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { router, useLocalSearchParams  } from "expo-router";


export default function App() {
  const params = useLocalSearchParams();
  const [avaliacoes, setAvaliacoes] = useState([]);
  const [musicas, setMusicas] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [autores, setAutores] = useState([]);
  const [curtidas, setCurtidas] = useState([]);
  const [usuarioAtualId, setUsuarioAtualId] = useState(Number(params.usuarioId) || 0);

  useEffect(() => {
    fetch("http://localhost:3000/avaliacoes")
      .then((res) => res.json())
      .then((data) => setAvaliacoes(data))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    fetch("http://localhost:3000/usuarios")
      .then((res) => res.json())
      .then((data) => setUsuarios(data))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    fetch("http://localhost:3000/musica")
      .then((res) => res.json())
      .then((data) => setMusicas(data))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    fetch("http://localhost:3000/autores")
      .then((res) => res.json())
      .then((data) => setAutores(data))
      .catch((err) => console.error(err));
  }, []);

  const usuarioCurtiu = (avaliacaoId) => {
    return curtidas.some(
      (curtida) => curtida.usuario_id === usuarioAtualId && curtida.avaliacao_id === avaliacaoId
    );
  };

  const handleCurtir = async (avaliacaoId) => {
    try {
      const response = await fetch("http://localhost:3000/curtidas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          curtida: {
            usuario_id: usuarioAtualId,
            avaliacao_id: avaliacaoId,
          },
        }),
      });

      if (response.ok) {
        const novaCurtida = await response.json();
        setCurtidas([...curtidas, novaCurtida]);
        Alert.alert("Sucesso", "Avaliação curtida!");
      } else {
        Alert.alert("Erro", "Não foi possível curtir a avaliação.");
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Erro", "Erro na requisição.");
    }
  };

  const handleDescurtir = async (avaliacaoId) => {
    try {
      // Buscar curtidas para achar a curtida correta
      const response = await fetch("http://localhost:3000/curtidas");
      const todasCurtidas = await response.json();

      const curtida = todasCurtidas.find(
        (c) => c.usuario_id === usuarioAtualId && c.avaliacao_id === avaliacaoId
      );

      if (!curtida) {
        Alert.alert("Erro", "Curtida não encontrada.");
        return;
      }

      // Deletar curtida pelo id correto
      const deleteResponse = await fetch(`http://localhost:3000/curtidas/${curtida.id}`, {
        method: "DELETE",
      });

      if (deleteResponse.ok) {
        setCurtidas((prev) => prev.filter((c) => c.id !== curtida.id));
        Alert.alert("Sucesso", "Avaliação descurtida!");
      } else {
        Alert.alert("Erro", "Não foi possível descurtir a avaliação.");
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Erro", "Erro na requisição.");
    }
  };


  return (
    <ScrollView style={styles.container}>
      {avaliacoes.map((avaliacao) => {
        const usuario = usuarios.find((usuario) => usuario.id == avaliacao.usuario_id);
        const musica = musicas.find((musica) => musica.id == avaliacao.musica_id);
        const autor = autores.find((autor) => autor.id == musica.autor_id);

        return (
        <View key={avaliacao.id} style={styles.post}>
          <Text style={styles.usuario}>Usuário: {usuario ? usuario.nome : "Desconhecido"}</Text>
          <Text style={styles.musica}>Música: {musica ? musica.nome : "Desconhecida"}</Text>
          <Text style={styles.musica}>Autor: {autor ? autor.nome : "Desconhecido"}</Text>
          <Text style={styles.comentario}>{avaliacao.comentario}</Text>
          <Text style={styles.nota}>Nota: {avaliacao.nota}</Text>
          <TouchableOpacity style={styles.btCurtida} onPress={() => (usuarioCurtiu(avaliacao.id) ? handleDescurtir(avaliacao.id) : handleCurtir(avaliacao.id))}>
           <Text>{usuarioCurtiu(avaliacao.id) ? "❌" : "🔥"}</Text>
          </TouchableOpacity>
        </View>
        )
        })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  btCurtida: {
    width: 30
  },
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: "#320000",
  },
  post: {
    backgroundColor: "#230000",
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
  },
  usuario: { color: "white", fontWeight: "bold" },
  musica: { color: "white" },
  comentario: { color: "white", marginTop: 5 },
  nota: { color: "#c80000", marginTop: 5, fontWeight: "bold" },
});
