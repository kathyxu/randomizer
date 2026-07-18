import { useState } from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import CoinScreen from './src/screens/CoinScreen';
import HomeScreen, { Tool } from './src/screens/HomeScreen';
import NumberScreen from './src/screens/NumberScreen';
import WordScreen from './src/screens/WordScreen';

type View = 'home' | Tool;

export default function App() {
  const [view, setView] = useState<View>('home');
  const onBack = () => setView('home');

  return (
    <SafeAreaView style={styles.flex}>
      {view === 'home' && <HomeScreen onSelect={setView} />}
      {view === 'word' && <WordScreen onBack={onBack} />}
      {view === 'number' && <NumberScreen onBack={onBack} />}
      {view === 'coin' && <CoinScreen onBack={onBack} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ flex: { flex: 1 } });
