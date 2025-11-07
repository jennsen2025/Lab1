import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { navigationRef, navigate } from '../navigation/NavigationService';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    console.log('Presionaste Iniciar sesión');
  };

  const goToRegister = () => {
    // Navegar a pantalla de registro (ServiceRegistryScreen)
    navigate('ServiceRegistry');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Iniciar Sesión</Text>

      <CustomInput
        value={email}
        placeholder="Correo electrónico"
        onChange={setEmail}
        keyboardType="email-address"
      />

      <CustomInput
        value={password}
        placeholder="Contraseña"
        onChange={setPassword}
        secureTextEntry
      />

      <CustomButton title="Iniciar sesión" onPress={handleLogin} variant="primary" />

      <CustomButton
        title="Registrarse"
        onPress={goToRegister}
        variant="secondary"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
});
