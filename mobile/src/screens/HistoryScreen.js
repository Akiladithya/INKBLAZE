import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import Card from '../components/Card';
import { Colors, Spacing, FontSizes, FontWeights, BorderRadius } from '../utils/theme';

const HistoryScreen = ({ navigation }) => {
  const recentItems = [
    { id: 1, name: 'Document1.pdf', date: 'Today', type: 'PDF' },
    { id: 2, name: 'Notes.docx', date: 'Yesterday', type: 'DOCX' },
    { id: 3, name: 'Chapter5.pdf', date: '2 days ago', type: 'PDF' },
  ];

  const emptyHistory = recentItems.length === 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>History</Text>
          <View style={{ width: 50 }} />
        </View>

        {emptyHistory ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📭</Text>
            <Text style={styles.emptyTitle}>No History Yet</Text>
            <Text style={styles.emptySubtitle}>
              Your recent documents will appear here
            </Text>
            <Button
              title="Start Processing"
              onPress={() => navigation.navigate('Upload')}
              variant="primary"
              style={styles.emptyButton}
            />
          </View>
        ) : (
          <View style={styles.content}>
            <Text style={styles.sectionTitle}>Recent Documents</Text>

            {recentItems.map((item) => (
              <Card key={item.id} variant="outline" style={styles.historyCard}>
                <View style={styles.cardContent}>
                  <Text style={styles.itemIcon}>
                    {item.type === 'PDF' ? '📕' : '📘'}
                  </Text>
                  <View style={styles.itemInfo}>
                    <Text
                      style={styles.itemName}
                      numberOfLines={1}
                    >
                      {item.name}
                    </Text>
                    <Text style={styles.itemDate}>{item.date}</Text>
                  </View>
                  <TouchableOpacity style={styles.moreButton}>
                    <Text style={styles.moreButtonText}>⋯</Text>
                  </TouchableOpacity>
                </View>
              </Card>
            ))}

            <View style={styles.actionSection}>
              <Button
                title="Clear History"
                onPress={() => {}}
                variant="danger"
                style={styles.clearButton}
              />
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.bg.primary,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.bg.primary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.light,
  },
  backButton: {
    color: Colors.primary[500],
    fontSize: FontSizes.base,
    fontWeight: FontWeights.semibold,
  },
  headerTitle: {
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.bold,
    color: Colors.text.primary,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xl,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: Spacing.lg,
  },
  emptyTitle: {
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.bold,
    color: Colors.text.primary,
    marginBottom: Spacing.sm,
  },
  emptySubtitle: {
    fontSize: FontSizes.base,
    color: Colors.text.tertiary,
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  emptyButton: {
    width: '100%',
    marginTop: Spacing.lg,
  },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.semibold,
    color: Colors.text.primary,
    marginBottom: Spacing.lg,
  },
  historyCard: {
    marginBottom: Spacing.md,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemIcon: {
    fontSize: 32,
    marginRight: Spacing.md,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: FontSizes.base,
    fontWeight: FontWeights.semibold,
    color: Colors.text.primary,
    marginBottom: Spacing.xs,
  },
  itemDate: {
    fontSize: FontSizes.sm,
    color: Colors.text.tertiary,
  },
  moreButton: {
    padding: Spacing.sm,
  },
  moreButtonText: {
    fontSize: FontSizes.xl,
    color: Colors.text.secondary,
  },
  actionSection: {
    marginTop: Spacing.xl,
  },
  clearButton: {
    width: '100%',
  },
});

export default HistoryScreen;
