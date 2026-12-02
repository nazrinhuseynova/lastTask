import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { formatMoney, getClientTotal, type Client } from '@/data/clients';

type Props = {
  client: Client | null;
  rank?: number;
  onClose: () => void;
};

export function ClientModal({ client, rank, onClose }: Props) {
  return (
    <Modal
      visible={client !== null}
      animationType="slide"
      transparent
      onRequestClose={onClose}>
      
      <Pressable style={styles.backdrop} onPress={onClose} />

      {client && (
        <ThemedView style={styles.sheet}>
          
          <View style={styles.header}>
            <View style={[styles.avatar, { backgroundColor: client.color }]}>
              <ThemedText style={styles.avatarText}>{client.name[0]}</ThemedText>
            </View>
            <View style={styles.headerText}>
              <ThemedText type="subtitle" style={styles.name}>
                {client.name}
              </ThemedText>
              <ThemedText themeColor="textSecondary">{client.company}</ThemedText>
            </View>
            <Pressable onPress={onClose} hitSlop={12} accessibilityLabel="Close">
              <ThemedText type="subtitle">✕</ThemedText>
            </Pressable>
          </View>

          <ThemedView type="backgroundElement" style={styles.infoCard}>
            <InfoRow label="Email" value={client.email} />
            <InfoRow label="Phone" value={client.phone} />
            <InfoRow label="Total sales" value={formatMoney(getClientTotal(client))} />
            <InfoRow label="Orders" value={String(client.sales.length)} />
            {rank !== undefined && <InfoRow label="Rank" value={`#${rank}`} />}
          </ThemedView>

        
          <ThemedText type="smallBold" style={styles.salesTitle}>
            Sales
          </ThemedText>
          <ScrollView
            style={styles.salesScroll}
            contentContainerStyle={styles.salesContent}
            showsVerticalScrollIndicator>
            {client.sales.map((sale) => (
              <ThemedView key={sale.id} type="backgroundElement" style={styles.saleRow}>
                <View style={styles.saleInfo}>
                  <ThemedText>{sale.product}</ThemedText>
                  <ThemedText type="small" themeColor="textSecondary">
                    {sale.date}
                  </ThemedText>
                </View>
                <ThemedText type="smallBold">{formatMoney(sale.amount)}</ThemedText>
              </ThemedView>
            ))}
          </ScrollView>
        </ThemedView>
      )}
    </Modal>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <ThemedText type="small" themeColor="textSecondary">
        {label}
      </ThemedText>
      <ThemedText type="smallBold">{value}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '78%',
    borderTopLeftRadius: Spacing.four,
    borderTopRightRadius: Spacing.four,
    padding: Spacing.three,
    gap: Spacing.three,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 700,
  },
  headerText: {
    flex: 1,
  },
  name: {
    fontSize: 22,
    lineHeight: 28,
  },
  infoCard: {
    borderRadius: Spacing.three,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  salesTitle: {
    marginTop: Spacing.one,
  },
  salesScroll: {
    flex: 1,
  },
  salesContent: {
    gap: Spacing.two,
    paddingBottom: Spacing.four,
  },
  saleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: Spacing.three,
    padding: Spacing.three,
  },
  saleInfo: {
    flex: 1,
  },
});