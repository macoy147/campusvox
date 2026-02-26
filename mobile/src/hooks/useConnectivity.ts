import { useState, useEffect } from 'react';
import * as Network from 'expo-network';

export type ConnectivityStatus = 'checking' | 'connected' | 'disconnected';

export const useConnectivity = () => {
  const [status, setStatus] = useState<ConnectivityStatus>('checking');
  const [retryCount, setRetryCount] = useState(0);

  const checkConnectivity = async () => {
    try {
      const networkState = await Network.getNetworkStateAsync();
      
      if (networkState.isConnected && networkState.isInternetReachable) {
        setStatus('connected');
        setRetryCount(0);
      } else {
        setStatus('disconnected');
      }
    } catch (error) {
      console.error('Connectivity check error:', error);
      setStatus('disconnected');
    }
  };

  useEffect(() => {
    checkConnectivity();

    // Set up interval to check connectivity
    const interval = setInterval(() => {
      if (status === 'disconnected') {
        checkConnectivity();
        setRetryCount((prev) => prev + 1);
      }
    }, 5000); // Check every 5 seconds when disconnected

    return () => clearInterval(interval);
  }, [status]);

  return { status, retryCount, checkConnectivity };
};
