import React from 'react';
import {KeyboardProvider} from 'react-native-keyboard-controller';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {StyleSheet} from 'react-native';
import NominationScreen from './src/NominationScreen';

export default function App() {
  return (
    <GestureHandlerRootView style={styles.container}>
      <KeyboardProvider>
        <NominationScreen />
      </KeyboardProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
