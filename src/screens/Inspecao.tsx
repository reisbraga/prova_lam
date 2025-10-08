import React, { useEffect, useState } from "react";
import { View, Text, TextInput, Button, FlatList, StyleSheet } from "react-native";
import * as SQLite from "expo-sqlite"

//Bruno, eu fui burra e sai fazendo antes de ler kkk ai agora essa página existe :)

export default function App() {

  type Inspecao = {
    id: number;
    titulo: string;
    descricao: string;
    status: string;
    
  }

  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [status, setStatus] = useState("");
  const [inspecoes, setInspecoes] = useState<Inspecao[]>([]);
  const [db, setDb] = useState<SQLite.SQLiteDatabase | null>(null);

  useEffect(() => {
    const initDb = async () => {
      const database: SQLite.SQLiteDatabase = 
                await SQLite.openDatabaseAsync("inspecoes.db");
      setDb(database); 
      const result = await database.getAllAsync("PRAGMA table_info(inspecoes);");
      console.log('Estrutura da tabela inspecoes:', result);
      await database.execAsync("DROP TABLE IF EXISTS inspecoes;");
      await database.execAsync(`
        CREATE TABLE IF NOT EXISTS inspecoes ( 
          id INTEGER PRIMARY KEY AUTOINCREMENT, 
          titulo TEXT, 
          descricao TEXT, 
          status TEXT 
        ); 
      `) 
    }; 
    initDb(); 
  }, []);

  useEffect(() => {
    carregarInspecoes();
  }, [db]);

  const adicionarInspecao = async () =>{
    if(!db) {
      return;
    }
    if(titulo.trim() === "" || descricao.trim() === "" || status.trim() === ""){
      return;
    }
    await db.runAsync("INSERT INTO inspecoes(titulo, descricao, status) VALUES (?, ?, ?);",[titulo, descricao, status]);
    setTitulo("");
    setDescricao("");
    setStatus("");
    carregarInspecoes();
  }

  const carregarInspecoes = async () => {
    if(!db) 
      return;
    const r = await db.getAllAsync<Inspecao>("SELECT * FROM inspecoes;");
    setInspecoes(r);
  }  
  
  const atualizarInspecao = async (id: number, titu: string, desc: string, stat: string) => {
    if(!db){
      return;
    }
    await db.runAsync("UPDATE inspecoes SET titu = ?, descricao = ?, status = ? " +
                  " WHERE id = ?;", [titu, desc, stat, id]);
    carregarInspecoes();
  }

  const deletarInspecao = async (id: number) => {
    if(!db){
      return;
    }
    await db.runAsync("DELETE FROM inspecoes WHERE id = ?;", [id]);
    carregarInspecoes();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Minhas Inpeções</Text>
      <TextInput
        placeholder="Digite um titulo..."
        value={titulo}
        onChangeText={setTitulo}
        style={styles.texto}
      />
      <TextInput
        placeholder="Digite uma descrição..."
        value={descricao}
        onChangeText={setDescricao}
        style={styles.texto}
      />
      <TextInput
        placeholder="Digite o status..."
        value={status}
        onChangeText={setStatus}
        style={styles.texto}
      />
      <Button title="Adicionar" onPress={adicionarInspecao} />

      <FlatList
        data={inspecoes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.lista}>
            <Text>{item.titulo}</Text>
            <Text>{item.descricao}</Text>
            <Text>{item.status}</Text>
            <View style={{ flexDirection: "row", gap: 10 }}>
              <Button title="Editar" onPress={() => atualizarInspecao(item.id, item.titulo, item.descricao, item.status)} />
              <Button title="Excluir" onPress={() => deletarInspecao(item.id)} />
            </View>
          </View>
        )}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  titulo: {
    fontSize: 20,
    marginBottom: 30,
    marginTop: 20,
  },
  lista: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  texto: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    marginBottom: 10,
    borderRadius: 5,
  }
});
