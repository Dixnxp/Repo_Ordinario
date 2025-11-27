import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@expo/vector-icons/Ionicons';

// Importa el contexto y las pantallas
import { AuthContext } from '../context/AuthContext';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import Screen1 from '../screens/Screen1';
import Screen2 from '../screens/Screen2';
import Screen3 from '../screens/Screen3';
import Screen4 from '../screens/Screen4';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// STACK DE APP: Las 5 pantallas para usuarios logueados
function AppStack() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                // Configura iconos para cada pestaña
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;
                    if (route.name === 'Home') {
                        iconName = focused ? 'home' : 'home-outline';
                    } else if (route.name === 'Screen1') {
                        iconName = focused ? 'apps' : 'apps-outline';
                    } else if (route.name === 'Screen2') {
                        iconName = focused ? 'cog' : 'cog-outline';
                    } else if (route.name === 'Screen3') {
                        iconName = focused ? 'person' : 'person-outline';
                    } else if (route.name === 'Screen4') {
                        iconName = focused ? 'mail' : 'mail-outline';
                    }
                    return <Ionicons name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: 'blue',
                tabBarInactiveTintColor: 'gray',
                headerShown: false, // Oculta el header de los tabs si quieres
            })}
        >
            {/* Estas son tus 5 pantallas */}
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Screen1" component={Screen1} />
            <Tab.Screen name="Screen2" component={Screen2} />
            <Tab.Screen name="Screen3" component={Screen3} />
            <Tab.Screen name="Screen4" component={Screen4} />
        </Tab.Navigator>
    );
}

// STACK DE AUTENTICACIÓN: Pantallas para usuarios no logueados
function AuthStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Bienvenido' }} />
        </Stack.Navigator>
    );
}

// COMPONENTE NAVEGADOR PRINCIPAL
export default function AppNav() {
    // 1. Lee el 'userToken' del contexto
    const { userToken } = useContext(AuthContext);

    return (
        <NavigationContainer>
            {/* 2. Decide qué stack mostrar */}
            {userToken ? <AppStack /> : <AuthStack />}
        </NavigationContainer>
    );
}