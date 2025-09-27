import React, {useEffect, useMemo, useState} from "react";
import {View, Text, FlatList, ActivityIndicator,
TextInput, Image} from 'react-native'

export default function Pokemon(){
    const [pokemon, setPokemon] = useState([]);
    const [loading, setLoading] = useState(true);
    const [query, setQuery] = useState("");
    
    useEffect( () => {
        async function load(){
            try{
                debugger
                const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
                const data = await res.json();
                setPokemon(
                    data.results.map((p) => {
                        const id = p.url.aplit("/").filter(Boolean).pop();
                        return {
                            id, name:p.name, image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/${id}png`
                        }
                    })
                )
            } catch (error){
                console.error();
            }
            finally{
                setLoading(false)
            }
        }

        load();
    }, [] );
    const dataFiltered = pokemons.filter((p) =>
    p.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  if (loading) return <ActivityIndicator size="large" />;

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <TextInput
        placeholder="Buscar PokÃ©mon"
        value={query}
        onChangeText={setQuery}
        style={{ borderWidth: 1, marginBottom: 12, padding: 8 }}
      />
      <FlatList
        data={dataFiltered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 8 }}>
            <Image source={{ uri: item.image }} style={{ width: 50, height: 50, marginRight: 8 }} />
            <Text>{item.name}</Text>
          </View>
        )}
        ListEmptyComponent={<Text>Nenhum PokÃ©mon encontrado</Text>}
      />
    </View>
  );
}



