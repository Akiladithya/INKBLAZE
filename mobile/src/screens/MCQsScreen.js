import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Share,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import Card from '../components/Card';
import { Colors, Spacing, FontSizes, FontWeights, BorderRadius } from '../utils/theme';

const MCQsScreen = ({ navigation, route }) => {
  const { mcqs, fileName } = route.params || {};
  const [selectedAnswers, setSelectedAnswers] = useState({});

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${fileName}\n\nGenerated MCQs:\n${mcqs}`,
        title: 'MCQ Master Results',
      });
    } catch (error) {
      console.log(error);
    }
  };

  // Parse MCQs (basic parsing, adjust based on format)
  const mcqArray = mcqs.split('\n\n').filter((q) => q.trim());

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Questions</Text>
          <TouchableOpacity onPress={handleShare}>
            <Text style={styles.shareButton}>📤</Text>
          </TouchableOpacity>
        </View>

        {/* File Info */}
        <Card variant="elevated" style={styles.fileCard}>
          <Text style={styles.fileIcon}>📄</Text>
          <Text style={styles.fileName}>{fileName}</Text>
          <Text style={styles.questionCount}>
            {mcqArray.length} Questions Generated
          </Text>
        </Card>

        {/* Questions List */}
        <View style={styles.questionsSection}>
          {mcqArray.map((question, index) => (
            <Card key={index} variant="outline" style={styles.questionCard}>
              <View style={styles.questionHeader}>
                <View style={styles.questionNumber}>
                  <Text style={styles.questionNumberText}>{index + 1}</Text>
                </View>
                <Text style={styles.questionText} numberOfLines={2}>
                  {question.split('\n')[0]}
                </Text>
              </View>
              <Text style={styles.questionFullText}>{question}</Text>
            </Card>
          ))}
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
  questionCount: {
    fontSize: FontSizes.sm,
    color: Colors.primary[500],
    fontWeight: FontWeights.semibold,
  },
  questionsSection: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  questionCard: {
    marginBottom: Spacing.md,
  },
  questionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  questionNumber: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.primary[600],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  questionNumberText: {
    color: Colors.text.primary,
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.bold,
  },
  questionText: {
    flex: 1,
    fontSize: FontSizes.base,
    fontWeight: FontWeights.semibold,
    color: Colors.text.primary,
  },
  questionFullText: {
    fontSize: FontSizes.sm,
    color: Colors.text.secondary,
    lineHeight: 20,
    paddingLeft: Spacing.lg,
  },
  actionSection: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  actionButton: {
    marginBottom: Spacing.md,
  },
});

export default MCQsScreen;
