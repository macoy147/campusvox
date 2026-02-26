import React, { useEffect } from 'react';
import { View, StyleSheet, Image, ActivityIndicator } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { useConnectivity } from '../hooks/useConnectivity';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface LoadingScreenProps {
  onConnected: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onConnected }) => {
  const { status, retryCount } = useConnectivity();
  const theme = useTheme();

  useEffect(() => {
    if (status === 'connected') {
      onConnected();
    }
  }, [status, onConnected]);

  const getRetrySeconds = () => {
    return 5 - (retryCount % 5);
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

        <View style={styles.statusContainer}>
          {status === 'checking' && (
            <>
              <ActivityIndicator size="large" color={theme.colors.primary} />
              <Text style={styles.statusText}>Checking connection...</Text>
            </>
          )}

          {status === 'disconnected' && (
            <>
              <MaterialCommunityIcons
                name="wifi-off"
                size={48}
                color={theme.colors.error}
              />
              <Text style={[styles.statusText, { color: theme.colors.error }]}>
                No internet connection
              </Text>
              <Text style={styles.retryText}>
                Retrying in {getRetrySeconds()} seconds...
              </Text>
            </>
          )}

          {status === 'connected' && (
            <>
              <MaterialCommunityIcons
                name="check-circle"
                size={48}
                color={theme.colors.primary}
              />
              <Text style={[styles.statusText, { color: theme.colors.primary }]}>
                Connected!
              </Text>
            </>
          )}
        </View>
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
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 32,
  },
  statusContainer: {
    alignItems: 'center',
    gap: 16,
  },
  statusText: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  retryText: {
    fontSize: 14,
    textAlign: 'center',
    opacity: 0.7,
  },
});
