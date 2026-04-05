import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Screens
import LandingScreen from './src/screens/LandingScreen';
import UploadScreen from './src/screens/UploadScreen';
import HighlightedScreen from './src/screens/HighlightedScreen';
import MCQsScreen from './src/screens/MCQsScreen';
import HistoryScreen from './src/screens/HistoryScreen';

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            cardStyle: { backgroundColor: '#0f172a' },
          }}
        >
          <Stack.Screen
            name="Landing"
            component={LandingScreen}
            options={{ animationEnabled: false }}
          />
          <Stack.Screen
            name="Upload"
            component={UploadScreen}
            options={{
              presentation: 'card',
              animationEnabled: true,
            }}
          />
          <Stack.Screen
            name="Highlighted"
            component={HighlightedScreen}
            options={{
              presentation: 'card',
              animationEnabled: true,
            }}
          />
          <Stack.Screen
            name="MCQs"
            component={MCQsScreen}
            options={{
              presentation: 'card',
              animationEnabled: true,
            }}
          />
          <Stack.Screen
            name="History"
            component={HistoryScreen}
            options={{
              presentation: 'card',
              animationEnabled: true,
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar barStyle="light-content" backgroundColor="#0f172a" />
    </SafeAreaProvider>
  );
};

export default App;
