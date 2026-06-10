import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';

// ── Credenciales hardcodeadas ──────────────────────────────────────────────
const VALID_EMAIL = 'simon@galaxies.dev';
const VALID_PASSWORD = '1234567';

// ── Colores del tema ───────────────────────────────────────────────────────
const PURPLE = '#7B4FBE';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [exito, setExito] = useState(false);

  const handleLogin = () => {
    if (email === VALID_EMAIL && password === VALID_PASSWORD) {
      setExito(true);
      setMensaje('¡Bienvenido! Inicio de sesión exitoso.');
    } else {
      setExito(false);
      setMensaje('Usuario o contraseña incorrectos, vuelva a intentar.');
    }
  };

  const handleOlvidePassword = () => {
    Alert.alert('Recuperar contraseña', 'Funcionalidad no implementada aún.');
  };

  const handleCrearCuenta = () => {
    Alert.alert('Crear cuenta', 'Funcionalidad no implementada aún.');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ExpoStatusBar style="light" backgroundColor={PURPLE} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Login App (Apellido, Apellido)</Text>
      </View>

      {/* Contenido principal */}
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Espacio superior (logo iría aquí) */}
        <View style={styles.topSpace} />

        {/* Formulario */}
        <View style={styles.form}>
          {/* Campo email */}
          <TextInput
            style={styles.input}
            placeholder="simon@galaxies.dev"
            placeholderTextColor="#aaa"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              setMensaje('');
            }}
          />

          {/* Campo contraseña */}
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            placeholderTextColor="#aaa"
            secureTextEntry
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              setMensaje('');
            }}
          />

          {/* Mensaje de éxito / error */}
          {mensaje !== '' && (
            <Text style={[styles.mensaje, exito ? styles.exito : styles.error]}>
              {mensaje}
            </Text>
          )}

          {/* Botón INGRESAR */}
          <TouchableOpacity style={styles.botonIngresar} onPress={handleLogin} activeOpacity={0.8}>
            <Text style={styles.botonIngresarTexto}>INGRESAR</Text>
          </TouchableOpacity>

          {/* Links secundarios */}
          <TouchableOpacity onPress={handleOlvidePassword}>
            <Text style={styles.linkTexto}>Olvidaste la clave?</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleCrearCuenta}>
            <Text style={styles.linkTexto}>Crear Cuenta</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomSpace} />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },

  // ── Header ──────────────────────────────────────────────────────────────
  header: {
    backgroundColor: PURPLE,
    paddingVertical: 14,
    alignItems: 'center',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },

  // ── Layout ───────────────────────────────────────────────────────────────
  container: {
    flex: 1,
  },
  topSpace: {
    flex: 1,
  },
  bottomSpace: {
    flex: 0.5,
  },

  // ── Formulario ───────────────────────────────────────────────────────────
  form: {
    paddingHorizontal: 32,
    alignItems: 'stretch',
  },
  input: {
    backgroundColor: '#fff',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    marginBottom: 12,
    color: '#333',
  },

  // ── Botón ────────────────────────────────────────────────────────────────
  botonIngresar: {
    backgroundColor: PURPLE,
    borderRadius: 6,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 16,
  },
  botonIngresarTexto: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 1.2,
  },

  // ── Links ────────────────────────────────────────────────────────────────
  linkTexto: {
    textAlign: 'center',
    color: '#555',
    fontSize: 14,
    marginBottom: 8,
  },

  // ── Mensajes ─────────────────────────────────────────────────────────────
  mensaje: {
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 10,
    borderRadius: 4,
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  exito: {
    color: '#2e7d32',
    backgroundColor: '#e8f5e9',
  },
  error: {
    color: '#c62828',
    backgroundColor: '#ffebee',
  },
});
