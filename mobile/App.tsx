import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PaperProvider } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider, useAuth } from './src/contexts/AuthContext';
import { LoadingScreen } from './src/screens/LoadingScreen';
import { LoginScreen } from './src/screens/LoginScreen';
import { lightTheme, darkTheme } from './src/theme/theme';
import { useColorScheme } from 'react-native';

const Stack = createNativeStackNavigator();

function AppNavigator() {
  const [isConnected, setIsConnected] = useState(false);
  const { isAuthenticated, isLoading } = useAuth();

  if (!isConnected) {
    return <LoadingScreen onConnected={() => setIsConnected(true)} />;
  }

  if (isLoading) {
    return <LoadingScreen onConnected={() => {}} />;
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!isAuthenticated ? (
        <Stack.Screen name="Login">
          {(props) => <LoginScreen {...props} onLoginSuccess={() => {}} />}
        </Stack.Screen>
      ) : (
        <>
          {/* Home and other authenticated screens will be added in Phase 2 */}
          <Stack.Screen name="Home">
            {() => (
              <LoadingScreen onConnected={() => {}} />
            )}
          </Stack.Screen>
        </>
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? darkTheme : lightTheme;

  return (
    <PaperProvider theme={theme}>
      <AuthProvider>
        <NavigationContainer>
          <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
          <AppNavigator />
        </NavigationContainer>
      </AuthProvider>
    </PaperProvider>
  );
}
