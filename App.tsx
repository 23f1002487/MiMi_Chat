import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {StyleSheet} from 'react-native';

import MainNavigator from '@/navigation/MainNavigator';
import {SpacesProvider} from '@/spaces/SpacesContext';
import {MessagingProvider} from '@/messaging/MessagingContext';
import {AIProvider} from '@/ai-core/AIContext';
import {StorageProvider} from '@/storage/StorageContext';

const App: React.FC = () => {
  return (
    <GestureHandlerRootView style={styles.container}>
      <SafeAreaProvider>
        <StorageProvider>
          <AIProvider>
            <MessagingProvider>
              <SpacesProvider>
                <NavigationContainer>
                  <MainNavigator />
                </NavigationContainer>
              </SpacesProvider>
            </MessagingProvider>
          </AIProvider>
        </StorageProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;