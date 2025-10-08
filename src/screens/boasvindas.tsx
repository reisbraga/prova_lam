import React, { useState } from 'react';
import { View, StyleSheet, Text, TextInput } from 'react-native';

import LoginScreen {nome} from '../screens/login';

export default function boasvindas({ route }: any) {
    

    const [senha, setSenha] = useState('');    
    const { ola } = route.params;
    const { nome } = LoginScreen.nome);
    
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Bem-vindo, {nome}!</Text>
        <TextInput placeholder='Senha... ' value={senha} onChangeText={setSenha} />
      </View>
    );
  }

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 30,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
    },
    text: {
        fontSize: 22,
        textAlign: 'center',
    },
    label: {
        fontSize: 18,
        marginTop: 10,
    },
    input: {
        borderWidth: 1,
        borderColor: '#999',
        padding: 10,
        marginBottom: 10,
        borderRadius: 6,
    },
});