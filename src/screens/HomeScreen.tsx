import { Pressable, StyleSheet, Text, View } from 'react-native';
import { radius, ui } from '../theme';

export type Tool = 'word' | 'number' | 'coin';

interface Props {
  onSelect: (tool: Tool) => void;
}

const TILES: { id: Tool; label: string; subtitle: string }[] = [
  { id: 'word', label: 'Word', subtitle: 'Random word by category' },
  { id: 'number', label: 'Number', subtitle: 'Random number in a range' },
  { id: 'coin', label: 'Heads or Tails', subtitle: 'Flip a coin' },
];

export default function HomeScreen({ onSelect }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>randomizer</Text>
      <Text style={styles.subtitle}>Pick a tool.</Text>

      <View style={styles.tiles}>
        {TILES.map((tile) => (
          <Pressable
            key={tile.id}
            onPress={() => onSelect(tile.id)}
            style={({ pressed }) => [styles.tile, { opacity: pressed ? 0.85 : 1 }]}
          >
            <Text style={styles.tileLabel}>{tile.label}</Text>
            <Text style={styles.tileSubtitle}>{tile.subtitle}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ui.background, padding: 24, paddingTop: 100 },
  title: { fontSize: 30, fontWeight: '800', color: ui.ink, textAlign: 'center', marginBottom: 6 },
  subtitle: { fontSize: 15, color: ui.inkSoft, textAlign: 'center', marginBottom: 40 },
  tiles: { gap: 16 },
  tile: {
    backgroundColor: ui.surface,
    borderWidth: 1.5,
    borderColor: ui.border,
    borderRadius: radius.md,
    padding: 24,
  },
  tileLabel: { fontSize: 20, fontWeight: '800', color: ui.ink, marginBottom: 4 },
  tileSubtitle: { fontSize: 14, color: ui.inkSoft },
});
