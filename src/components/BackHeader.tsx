import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ui } from '../theme';

interface Props {
  title: string;
  onBack: () => void;
}

export default function BackHeader({ title, onBack }: Props) {
  return (
    <View style={styles.row}>
      <Pressable onPress={onBack} hitSlop={12}>
        <Text style={styles.back}>← Back</Text>
      </Pressable>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.spacer} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24, marginBottom: 24 },
  back: { fontSize: 15, fontWeight: '700', color: ui.accent },
  title: { flex: 1, fontSize: 17, fontWeight: '700', color: ui.ink, textAlign: 'center' },
  spacer: { width: 56 },
});
