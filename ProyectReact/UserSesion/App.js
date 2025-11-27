import { StyleSheet, Text, Button, View } from 'react-native';
import { userToken, AuthProvider, AuthContext } from './AuthContext';
import React, { useContext } from 'react';

function MainScreen() {
  const { userToken, login, logout } = useContext(AuthContext);
  return (
    <View style={styles.container}>
      <Text onPress={()=> login("token246")}> Logueate! {userToken} </Text>
      <Button title='logout' onPress={logout}/>
      <STACKNAVIGATOR/>
    </View>
  );
}

export default function App() {
  return (
    <AuthProvider >
      <MainScreen/>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
