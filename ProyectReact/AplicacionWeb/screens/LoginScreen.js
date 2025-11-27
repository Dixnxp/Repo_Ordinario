import React, { useContext } from "react";
import { View, Button, StyleSheet, Text } from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function LoginScreen() {
    // 1. Obtenemos la función 'login' del contexto
    const { login } = useContext(AuthContext);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>App de Demostración</Text>
            <Button
                title="Iniciar Sesión (Simulado)"
                onPress={() => {
                    // 2. Llamamos a login con un token falso para simular el éxito
                    login("mi-token-falso-12345");
                }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
    },
});
