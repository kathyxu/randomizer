import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import BackHeader from '../components/BackHeader';
import Button from '../components/Button';
import { CATEGORIES_WITH_ANY } from '../data/words';
import { radius, ui } from '../theme';

interface Props {
  onBack: () => void;
}

export default function WordScreen({ onBack }: Props) {
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);

  function handleGenerate() {
    const category = CATEGORIES_WITH_ANY.find((c) => c.id === categoryId);
    if (!category) return;
    const word = category.words[Math.floor(Math.random() * category.words.length)];
    setResult(word);
  }

  return (
    <View style={styles.container}>
      <BackHeader title="Word" onBack={onBack} />

      <ScrollView contentContainerStyle={styles.chips}>
        {CATEGORIES_WITH_ANY.map((category) => {
          const isSelected = category.id === categoryId;
          return (
            <Pressable
              key={category.id}
              onPress={() => {
                setCategoryId(category.id);
                setResult(null);
              }}
              style={[styles.chip, isSelected && styles.chipSelected]}
            >
              <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>{category.label}</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {result && (
        <View style={styles.resultCard}>
          <Text style={styles.resultLabel}>{CATEGORIES_WITH_ANY.find((c) => c.id === categoryId)?.label}</Text>
          <Text style={styles.resultWord}>{result}</Text>
        </View>
      )}

      <View style={styles.footer}>
        <Button label="Generate" onPress={handleGenerate} disabled={!categoryId} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ui.background, paddingTop: 56 },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  chip: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: ui.surface,
    borderWidth: 1.5,
    borderColor: ui.border,
  },
  chipSelected: { backgroundColor: ui.accent, borderColor: ui.accent },
  chipText: { fontSize: 14, fontWeight: '600', color: ui.ink },
  chipTextSelected: { color: '#FFFFFF' },
  resultCard: {
    marginHorizontal: 24,
    marginTop: 8,
    backgroundColor: ui.accentSoft,
    borderRadius: radius.md,
    padding: 24,
    alignItems: 'center',
  },
  resultLabel: { fontSize: 13, fontWeight: '700', color: ui.accent, marginBottom: 6, textTransform: 'uppercase' },
  resultWord: { fontSize: 28, fontWeight: '800', color: ui.ink },
  footer: { marginTop: 'auto', padding: 24 },
});
