import { MD3LightTheme, MD3DarkTheme } from 'react-native-paper';

// These colors will be extracted from the CampusVox logo
// For now, using placeholder colors that should be updated
export const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#2196F3',
    primaryContainer: '#BBDEFB',
    secondary: '#03A9F4',
    secondaryContainer: '#B3E5FC',
    tertiary: '#00BCD4',
    error: '#F44336',
    background: '#FFFFFF',
    surface: '#F5F5F5',
    surfaceVariant: '#E0E0E0',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
    onBackground: '#000000',
    onSurface: '#000000',
  },
};

export const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#64B5F6',
    primaryContainer: '#1976D2',
    secondary: '#4FC3F7',
    secondaryContainer: '#0288D1',
    tertiary: '#4DD0E1',
    error: '#EF5350',
    background: '#121212',
    surface: '#1E1E1E',
    surfaceVariant: '#2C2C2C',
    onPrimary: '#000000',
    onSecondary: '#000000',
    onBackground: '#FFFFFF',
    onSurface: '#FFFFFF',
  },
};
