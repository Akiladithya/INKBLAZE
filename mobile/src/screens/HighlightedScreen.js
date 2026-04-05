import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Share,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import Card from '../components/Card';
import { Colors, Spacing, FontSizes, FontWeights, BorderRadius } from '../utils/theme';

const HighlightedScreen = ({ navigation, route }) => {
  const { highlightedText, mcqText, fileName } = route.params || {};
  const { width } = useWindowDimensions();

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${fileName}\n\nHighlighted Sentences:\n${highlightedText}\n\n${mcqText}`,
        title: 'MCQ Master Results',
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Results</Text>
          <TouchableOpacity onPress={handleShare}>
            <Text style={styles.shareButton}>📤</Text>
          </TouchableOpacity>
        </View>

        {/* File Info */}
        <Card variant="elevated" style={styles.fileCard}>
          <Text style={styles.fileIcon}>📄</Text>
          <Text style={styles.fileName}>{fileName}</Text>
          <Text style={styles.fileStatus}>✓ Successfully Processed</Text>
        </Card>

        {/* Highlighted Sentences */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📍 Highlighted Sentences</Text>
          <Card variant="default" style={styles.contentCard}>
            <Text style={styles.contentText}>{highlightedText}</Text>
          </Card>
        </View>

        {/* Generated MCQs */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>❓ Generated MCQs</Text>
          <Card variant="default" style={styles.contentCard}>
            <Text style={styles.contentText}>{mcqText}</Text>
          </Card>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionSection}>
          <Button
            title="Generate More"
            onPress={() => {
              navigation.navigate('Upload');
            }}
            variant="secondary"
            style={styles.actionButton}
          />
          <Button
            title="Back to Home"
            onPress={() => {
              navigation.popToTop();
            }}
            variant="primary"
            style={styles.actionButton}
          />
        </View>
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
  shareButton: {
    fontSize: FontSizes.xl,
  },
  fileCard: {
    marginHorizontal: Spacing.lg,
    marginVertical: Spacing.lg,
    alignItems: 'center',
  },
  fileIcon: {
    fontSize: 48,
    marginBottom: Spacing.md,
  },
  fileName: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.semibold,
    color: Colors.text.primary,
    marginBottom: Spacing.sm,
    textAlign: 'center',
  },
  fileStatus: {
    fontSize: FontSizes.sm,
    color: Colors.success,
    fontWeight: FontWeights.semibold,
  },
  section: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.semibold,
    color: Colors.text.primary,
    marginBottom: Spacing.md,
  },
  contentCard: {
    minHeight: 200,
  },
  contentText: {
    fontSize: FontSizes.sm,
    color: Colors.text.secondary,
    lineHeight: 24,
  },
  actionSection: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  actionButton: {
    marginBottom: Spacing.md,
  },
});

export default HighlightedScreen;
