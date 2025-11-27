// Archivo: App.js
import React from 'react';
import { AuthProvider } from './context/AuthContext';
import AppNav from './navigation/AppNav';

export default function App() {
  return (
    // 1. El AuthProvider envuelve todo
    <AuthProvider>
      {/* 2. AppNav ahora tiene acceso al contexto */}
      <AppNav />
    </AuthProvider>
  );
}