import { router, useLocalSearchParams } from "expo-router";
import { useState, useEffect } from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert, Button, TextInput } from "react-native";
import RNPickerSelect from 'react-native-picker-select';

export default function pagCriar() {
     const params = useLocalSearchParams();
     const [ musicaSelect, setMusicaSelect ] = useState(undefined); 
     const [ musicas, setMusicas ] = useState([]); 
     const [ comentario, setComentario ] = useState(""); 
     const [ nota, setNota ] = useState(0); 
     const [ usuarioConectado, setUsuarioConectado ] = useState(0);
     useEffect(() => {
    if (params.usuarioId) {
        setUsuarioConectado(Number(params.usuarioId));
    }
}, [params.usuarioId]);

    useEffect(() => {
        fetch("http://localhost:3000/musica")
          .then((res) => res.json())
          .then(setMusicas)
          .catch((err) => console.error("Erro ao buscar dados:", err));
      }, []);

    const handleCriar = async () => {
        const novaAvaliacao = { usuario_id: usuarioConectado, musica_id: musicaSelect, comentario, nota }
    try {
      const response = await fetch("http://localhost:3000/avaliacoes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ avaliacao: novaAvaliacao }),
      });

      if (response.ok) {
        const created = await response.json();
        Alert.alert("Sucesso", "Usuário criado com sucesso!");
        router.push({ pathname: "/(tabs)/pagPrincipal", params: { usuarioId: usuarioConectado } })
      }
    } catch (err) {
      console.error("Erro no POST:", err);
    }
  };

    return (
        <View>
            <View style={{ flex: 1, backgroundColor: "#141414", padding: 20 }}>
                        <View
                        style={{
                            backgroundColor: "#000",
                            padding: 20,
                            borderRadius: 10,
                            marginBottom: 30,
                        }}
                        >
                        <Text style={{ color: "#fff", fontSize: 24, marginBottom: 10 }}>Postar</Text>
                
                        <RNPickerSelect
                            onValueChange={(value) => setMusicaSelect(value)}
                            items={musicas.map((m) => ({
                                label: `Música: ${m.nome} - Autor_id: ${m.autor_id}`,
                                value: m.id
                            }))}
                            placeholder={{ label: 'Selecione uma opção...', value: undefined }}
                        />

                        <TextInput
                            placeholder="comentario"
                            placeholderTextColor="#bbb"
                            value={comentario}
                            onChangeText={setComentario}
                            style={{
                            backgroundColor: "#1e1e1e",
                            color: "#fff",
                            padding: 8,
                            marginBottom: 10,
                            borderRadius: 5,
                            }}
                        />

                        <TextInput
                            placeholder="nota de 1 a 5"
                            placeholderTextColor="#bbb"
                            value={nota}
                            onChangeText={setNota}
                            style={{
                            backgroundColor: "#1e1e1e",
                            color: "#fff",
                            padding: 8,
                            marginBottom: 10,
                            borderRadius: 5,
                            }}
                        />
                
                        <Button title="Postar" color="#bf2727" onPress={handleCriar} />
                        
                        </View>
                    </View>
        </View>
    )
}