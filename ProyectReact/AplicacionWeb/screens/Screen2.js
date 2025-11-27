// Archivo: src/screens/Screen1.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Screen2() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Pantalla 2</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 22,
    },
});