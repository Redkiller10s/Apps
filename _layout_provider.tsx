/**
 * Layout raiz do app com Expo Router
 */

import { Stack } from 'expo-router';
import { PaperProvider } from 'react-native-paper';
import { DatabaseProvider } from '../contexts/DatabaseContext';

export default function RootLayout() {
  return (
    <DatabaseProvider>
      <PaperProvider>
        <Stack
          screenOptions={{
            headerStyle: {
              backgroundColor: '#E9D5FF',
            },
            headerTintColor: '#4A0E4E',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        >
          <Stack.Screen
            name="index"
            options={{
              title: 'Minhas Contas - Teste',
            }}
          />
        </Stack>
      </PaperProvider>
    </DatabaseProvider>
  );
}
