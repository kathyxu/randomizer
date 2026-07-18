import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, View } from 'react-native';
import BackHeader from '../components/BackHeader';
import Button from '../components/Button';
import { radius, ui } from '../theme';

interface Props {
  onBack: () => void;
}

export default function NumberScreen({ onBack }: Props) {
  const [minText, setMinText] = useState('');
  const [maxText, setMaxText] = useState('');
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  function handleGenerate() {
    const min = parseInt(minText, 10);
    const max = parseInt(maxText, 10);

    if (isNaN(min) || isNaN(max)) {
      setError('Enter two whole numbers.');
      setResult(null);
      return;
    }
    if (min > max) {
      setError('First number must be less than or equal to the second.');
      setResult(null);
      return;
    }

    setError(null);
    setResult(Math.floor(Math.random() * (max - min + 1)) + min);
  }

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.container}>
        <BackHeader title="Number" onBack={onBack} />

        <View style={styles.form}>
          <View style={styles.inputRow}>
            <View style={styles.inputBlock}>
              <Text style={styles.inputLabel}>Min</Text>
              <TextInput
                style={styles.input}
                value={minText}
                onChangeText={setMinText}
                keyboardType="number-pad"
                placeholder="1"
                placeholderTextColor={ui.inkSoft}
              />
            </View>
            <View style={styles.inputBlock}>
              <Text style={styles.inputLabel}>Max</Text>
              <TextInput
                style={styles.input}
                value={maxText}
                onChangeText={setMaxText}
                keyboardType="number-pad"
                placeholder="100"
                placeholderTextColor={ui.inkSoft}
              />
            </View>
          </View>

          {error && <Text style={styles.error}>{error}</Text>}

          {result !== null && (
            <View style={styles.resultCard}>
              <Text style={styles.resultNumber}>{result}</Text>
            </View>
          )}
        </View>

        <View style={styles.footer}>
          <Button label="Generate" onPress={handleGenerate} />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1, backgroundColor: ui.background, paddingTop: 56 },
  form: { paddingHorizontal: 24, flex: 1 },
  inputRow: { flexDirection: 'row', gap: 16, marginBottom: 16 },
  inputBlock: { flex: 1 },
  inputLabel: { fontSize: 13, fontWeight: '700', color: ui.inkSoft, marginBottom: 8 },
  input: {
    backgroundColor: ui.surface,
    borderWidth: 1.5,
    borderColor: ui.border,
    borderRadius: radius.sm,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 20,
    fontWeight: '700',
    color: ui.ink,
    textAlign: 'center',
  },
  error: { color: '#D1495B', fontSize: 13, marginBottom: 16 },
  resultCard: {
    backgroundColor: ui.accentSoft,
    borderRadius: radius.md,
    paddingVertical: 40,
    alignItems: 'center',
  },
  resultNumber: { fontSize: 56, fontWeight: '800', color: ui.accent },
  footer: { padding: 24 },
});
