import React, { useContext, useState } from 'react';
import { View, Button, Text, StyleSheet } from 'react-native';
import { AuthContext } from '../context/AuthContext';

export default function HomeScreen() {
    // 1. Obtenemos la función 'logout' del contexto
    const { logout } = useContext(AuthContext);
    const [randomNumber, setRandomNumber] = useState(0);

    const generateNumber = () => {
        setRandomNumber(Math.floor(Math.random() * 100) + 1);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>¡Bienvenido!</Text>

            <Text style={styles.subtitle}>Ejemplo: Generador de Números</Text>
            <Text style={styles.number}>{randomNumber}</Text>
            <Button title="Generar Número" onPress={generateNumber} />

            <View style={styles.logoutButton}>
                <Button
                    title="Cerrar Sesión"
                    onPress={logout} // 2. Llamamos a logout
                    color="#ff3b30"
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 30,
    },
    subtitle: {
        fontSize: 18,
        marginBottom: 10,
    },
    number: {
        fontSize: 48,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    logoutButton: {
        marginTop: 50,
        width: '80%',
    },
});