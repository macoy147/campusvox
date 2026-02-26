import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Image, Alert } from 'react-native';
import { Button, Text, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useGoogleAuth, authenticateWithGoogle } from '../services/authService';
import { useAuth } from '../contexts/AuthContext';
import * as Google from 'expo-auth-session/providers/google';

interface LoginScreenProps {
  onLoginSuccess: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const [isLoading, setIsLoading] = useState(false);
  const theme = useTheme();
  const { login } = useAuth();
  const { request, response, promptAsync } = useGoogleAuth();

  useEffect(() => {
    if (response?.type === 'success') {
      handleGoogleResponse(response);
    }
  }, [response]);

  const handleGoogleResponse = async (response: any) => {
    setIsLoading(true);
    try {
      const { authentication } = response;
      
      // Get user info from Google
      const userInfoResponse = await fetch(
        'https://www.googleapis.com/userinfo/v2/me',
        {
          headers: { Authorization: `Bearer ${authentication.accessToken}` },
        }
      );
      
      const userInfo = await userInfoResponse.json();

      // Authenticate with backend
      const authResponse = await authenticateWithGoogle(
        authentication.idToken,
        userInfo.email,
        userInfo.name,
        userInfo.picture
      );

      login(authResponse.user);
      onLoginSuccess();
    } catch (error) {
      console.error('Login error:', error);
      Alert.alert(
        'Login Failed',
        'Unable to sign in with Google. Please try again.',
        [{ text: 'OK' }]
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await promptAsync();
    } catch (error) {
      console.error('Google sign-in error:', error);
      Alert.alert('Error', 'Failed to initiate Google sign-in');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.content}>
        {/* Logo */}
        <Image
          source={require('../../assets/campusvox-logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text variant="headlineLarge" style={[styles.title, { color: theme.colors.primary }]}>
          CampusVox
        </Text>

        <Text variant="bodyLarge" style={styles.subtitle}>
          Your voice matters
        </Text>

        {/* Google Sign-In Button */}
        <Button
          mode="contained"
          onPress={handleGoogleSignIn}
          disabled={!request || isLoading}
          loading={isLoading}
          style={styles.button}
          contentStyle={styles.buttonContent}
          icon={() => (
            <MaterialCommunityIcons name="google" size={24} color="white" />
          )}
        >
          Sign in with Google
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    padding: 32,
    width: '100%',
    maxWidth: 400,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 24,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 48,
    opacity: 0.7,
  },
  button: {
    width: '100%',
    marginTop: 16,
  },
  buttonContent: {
    height: 56,
  },
});
