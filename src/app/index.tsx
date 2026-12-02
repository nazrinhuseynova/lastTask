import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ClientModal } from '@/components/client-modal';
import { PieChart } from '@/components/pie-chart';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { clients, formatMoney, getClientTotal } from '@/data/clients';

export default function HomeScreen() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  
  const ranked = useMemo(
    () => [...clients].sort((a, b) => getClientTotal(b) - getClientTotal(a)),
    [],
  );
  const total = ranked.reduce((sum, c) => sum + getClientTotal(c), 0);
  const selectedIndex = ranked.findIndex((c) => c.id === selectedId);
  const selected = selectedIndex >= 0 ? ranked[selectedIndex] : null;

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <ThemedText type="subtitle">Sales Overview</ThemedText>
          <ThemedText themeColor="textSecondary">
            Total: {formatMoney(total)} · tap a slice to see the client
          </ThemedText>

          <View style={styles.chart}>
            <PieChart
              data={ranked.map((c) => ({
                id: c.id,
                value: getClientTotal(c),
                color: c.color,
              }))}
              onSlicePress={setSelectedId}
            />
          </View>

          <ThemedText type="smallBold">Top clients</ThemedText>
          {ranked.map((c, i) => (
            <Pressable key={c.id} onPress={() => setSelectedId(c.id)}>
              <ThemedView type="backgroundElement" style={styles.row}>
                <ThemedText type="smallBold" style={styles.rank}>
                  {i + 1}
                </ThemedText>
                <View style={[styles.dot, { backgroundColor: c.color }]} />
                <View style={styles.rowText}>
                  <ThemedText>{c.name}</ThemedText>
                  <ThemedText type="small" themeColor="textSecondary">
                    {c.sales.length} orders
                  </ThemedText>
                </View>
                <ThemedText type="smallBold">{formatMoney(getClientTotal(c))}</ThemedText>
              </ThemedView>
            </Pressable>
          ))}
        </ScrollView>
      </SafeAreaView>

      <ClientModal
        client={selected}
        rank={selected ? selectedIndex + 1 : undefined}
        onClose={() => setSelectedId(null)}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  safeArea: {
    flex: 1,
    maxWidth: MaxContentWidth,
  },
  content: {
    padding: Spacing.three,
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.four,
  },
  chart: {
    alignItems: 'center',
    paddingVertical: Spacing.three,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    padding: Spacing.three,
    borderRadius: Spacing.three,
  },
  rank: {
    width: 16,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  rowText: {
    flex: 1,
  },
});