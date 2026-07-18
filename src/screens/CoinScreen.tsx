import { useRef, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import BackHeader from '../components/BackHeader';
import Button from '../components/Button';
import { ui } from '../theme';

interface Props {
  onBack: () => void;
}

const TOTAL_FLIPS = 6;

export default function CoinScreen({ onBack }: Props) {
  const [display, setDisplay] = useState<'Heads' | 'Tails' | null>(null);
  const [flipping, setFlipping] = useState(false);
  const scaleX = useRef(new Animated.Value(1)).current;

  function handleFlip() {
    if (flipping) return;
    const finalResult: 'Heads' | 'Tails' = Math.random() < 0.5 ? 'Heads' : 'Tails';
    setFlipping(true);

    let flips = 0;
    function step() {
      Animated.timing(scaleX, { toValue: 0, duration: 110, useNativeDriver: true }).start(() => {
        flips++;
        setDisplay(flips === TOTAL_FLIPS ? finalResult : flips % 2 === 0 ? 'Heads' : 'Tails');
        Animated.timing(scaleX, { toValue: 1, duration: 110, useNativeDriver: true }).start(() => {
          if (flips < TOTAL_FLIPS) step();
          else setFlipping(false);
        });
      });
    }
    step();
  }

  return (
    <View style={styles.container}>
      <BackHeader title="Heads or Tails" onBack={onBack} />

      <View style={styles.stage}>
        <Animated.View style={[styles.coin, { transform: [{ scaleX }] }]}>
          <Text style={styles.coinText}>{display ? display[0] : '?'}</Text>
        </Animated.View>
        <Text style={styles.resultLabel}>{display ?? 'Tap flip to start'}</Text>
      </View>

      <View style={styles.footer}>
        <Button label="Flip" onPress={handleFlip} disabled={flipping} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ui.background, paddingTop: 56 },
  stage: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  coin: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: ui.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  coinText: { fontSize: 64, fontWeight: '800', color: '#FFFFFF' },
  resultLabel: { fontSize: 18, fontWeight: '700', color: ui.ink },
  footer: { padding: 24 },
});
