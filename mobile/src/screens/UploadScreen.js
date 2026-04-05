import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  ProgressBarAndroid,
  ProgressViewIOS,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as DocumentPicker from 'expo-document-picker';
import Button from '../components/Button';
import Card from '../components/Card';
import { Colors, Spacing, FontSizes, FontWeights, BorderRadius } from '../utils/theme';
import { highlightText, generateMCQs } from '../services/api';

const UploadScreen = ({ navigation }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [numQuestions, setNumQuestions] = useState('5');
  const [showQuestionInput, setShowQuestionInput] = useState(false);

  const pickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
      });

      if (result.type === 'success') {
        setSelectedFile(result);
        setShowQuestionInput(false);
        setUploadProgress(0);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick document');
    }
  };

  const handleHighlight = async () => {
    if (!selectedFile) {
      Alert.alert('Error', 'Please select a file first');
      return;
    }

    setLoading(true);
    setUploadProgress(0);

    try {
      const result = await highlightText(selectedFile, (progress) => {
        setUploadProgress(progress / 100);
      });

      navigation.navigate('Highlighted', {
        highlightedText: result.highlighted_text,
        mcqText: result.mcq_text,
        fileName: selectedFile.name,
      });
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
      setUploadProgress(0);
    }
  };

  const handleGenerateMCQs = async () => {
    if (!selectedFile) {
      Alert.alert('Error', 'Please select a file first');
      return;
    }

    const numQ = parseInt(numQuestions) || 5;

    if (numQ < 1 || numQ > 50) {
      Alert.alert('Error', 'Please enter a number between 1 and 50');
      return;
    }

    setLoading(true);
    setUploadProgress(0);

    try {
      const result = await generateMCQs(selectedFile, numQ, (progress) => {
        setUploadProgress(progress / 100);
      });

      navigation.navigate('MCQs', {
        mcqs: result.mcqs,
        fileName: selectedFile.name,
      });
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
      setUploadProgress(0);
    }
  };

  const getFileIcon = () => {
    if (!selectedFile) return '📄';
    const name = selectedFile.name.toLowerCase();
    if (name.endsWith('.pdf')) return '📕';
    if (name.endsWith('.docx')) return '📘';
    return '📄';
  };

  const ProgressBar = Platform.OS === 'android' ? ProgressBarAndroid : ProgressViewIOS;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Upload Document</Text>
          <View style={{ width: 50 }} />
        </View>

        {/* Upload Area */}
        <View style={styles.content}>
          <Card variant="elevated" style={styles.uploadCard}>
            {!selectedFile ? (
              <TouchableOpacity onPress={pickDocument} style={styles.uploadArea}>
                <Text style={styles.uploadIcon}>📤</Text>
                <Text style={styles.uploadTitle}>Choose Document</Text>
                <Text style={styles.uploadSubtitle}>
                  PDF or DOCX (Max 16 MB)
                </Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.fileInfo}>
                <Text style={styles.fileIcon}>{getFileIcon()}</Text>
                <View style={styles.fileDetails}>
                  <Text style={styles.fileName} numberOfLines={1}>
                    {selectedFile.name}
                  </Text>
                  <Text style={styles.fileSize}>
                    {Math.round(selectedFile.size / 1024)} KB
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={() => {
                    setSelectedFile(null);
                    setShowQuestionInput(false);
                  }}
                  style={styles.removeButton}
                >
                  <Text style={styles.removeButtonText}>✕</Text>
                </TouchableOpacity>
              </View>
            )}
          </Card>

          {/* Upload Progress */}
          {loading && uploadProgress > 0 && (
            <Card variant="default" style={styles.progressCard}>
              <Text style={styles.progressLabel}>
                Uploading... {Math.round(uploadProgress * 100)}%
              </Text>
              <ProgressBar
                progress={uploadProgress}
                color={Colors.primary[600]}
                style={styles.progressBar}
              />
            </Card>
          )}

          {/* Options */}
          {selectedFile && !loading && (
            <View style={styles.optionsSection}>
              <Text style={styles.optionsTitle}>What would you like to do?</Text>

              <Card variant="outline" style={styles.optionCard}>
                <Text style={styles.optionIcon}>🔍</Text>
                <Text style={styles.optionTitle}>Highlight & Generate MCQs</Text>
                <Text style={styles.optionDescription}>
                  Extract important sentences and create MCQs for highlighted content
                </Text>
                <Button
                  title="Highlight Text"
                  onPress={handleHighlight}
                  variant="primary"
                  disabled={loading}
                  style={styles.optionButton}
                />
              </Card>

              <Card variant="outline" style={styles.optionCard}>
                <Text style={styles.optionIcon}>❓</Text>
                <Text style={styles.optionTitle}>Generate Custom MCQs</Text>
                <Text style={styles.optionDescription}>
                  Create a specific number of MCQs from your entire document
                </Text>

                {showQuestionInput && (
                  <View style={styles.questionInput}>
                    <Text style={styles.questionLabel}>
                      Number of Questions (1-50):
                    </Text>
                    <TouchableOpacity
                      style={styles.inputField}
                      onPress={() => {}}
                    >
                      <Text style={styles.inputText}>{numQuestions}</Text>
                    </TouchableOpacity>

                    <View style={styles.buttonGroup}>
                      {[1, 5, 10, 20, 50].map((num) => (
                        <TouchableOpacity
                          key={num}
                          onPress={() => setNumQuestions(String(num))}
                          style={[
                            styles.quickButton,
                            numQuestions === String(num) &&
                              styles.quickButtonActive,
                          ]}
                        >
                          <Text
                            style={[
                              styles.quickButtonText,
                              numQuestions === String(num) &&
                                styles.quickButtonTextActive,
                            ]}
                          >
                            {num}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>
                )}

                <Button
                  title={
                    showQuestionInput
                      ? 'Generate MCQs'
                      : 'Set Number of Questions'
                  }
                  onPress={
                    showQuestionInput ? handleGenerateMCQs : () => setShowQuestionInput(true)
                  }
                  variant={showQuestionInput ? 'primary' : 'secondary'}
                  disabled={loading}
                  style={styles.optionButton}
                />
              </Card>
            </View>
          )}

          {/* Info Cards */}
          {!selectedFile && (
            <View style={styles.infoSection}>
              <Text style={styles.infoTitle}>Supported Formats</Text>
              <Card variant="outline" style={styles.infoCard}>
                <View style={styles.infoItem}>
                  <Text style={styles.infoBullet}>📕</Text>
                  <Text style={styles.infoText}>PDF Files</Text>
                </View>
                <View style={styles.infoItem}>
                  <Text style={styles.infoBullet}>📘</Text>
                  <Text style={styles.infoText}>Word Documents (.docx)</Text>
                </View>
                <View style={styles.infoItem}>
                  <Text style={styles.infoBullet}>📦</Text>
                  <Text style={styles.infoText}>Up to 16 MB file size</Text>
                </View>
              </Card>
            </View>
          )}

          {/* Loading State */}
          {loading && uploadProgress === 0 && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator
                size="large"
                color={Colors.primary[600]}
              />
              <Text style={styles.loadingText}>Processing your document...</Text>
            </View>
          )}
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
  content: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
  },
  uploadCard: {
    minHeight: 200,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  uploadArea: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadIcon: {
    fontSize: 56,
    marginBottom: Spacing.md,
  },
  uploadTitle: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.semibold,
    color: Colors.text.primary,
    marginBottom: Spacing.sm,
  },
  uploadSubtitle: {
    fontSize: FontSizes.sm,
    color: Colors.text.tertiary,
  },
  fileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  fileIcon: {
    fontSize: 48,
    marginRight: Spacing.lg,
  },
  fileDetails: {
    flex: 1,
  },
  fileName: {
    fontSize: FontSizes.base,
    fontWeight: FontWeights.semibold,
    color: Colors.text.primary,
    marginBottom: Spacing.xs,
  },
  fileSize: {
    fontSize: FontSizes.sm,
    color: Colors.text.secondary,
  },
  removeButton: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.error,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeButtonText: {
    color: Colors.text.primary,
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.bold,
  },
  progressCard: {
    marginBottom: Spacing.lg,
  },
  progressLabel: {
    fontSize: FontSizes.sm,
    color: Colors.text.secondary,
    marginBottom: Spacing.md,
  },
  progressBar: {
    height: 8,
    borderRadius: BorderRadius.full,
  },
  optionsSection: {
    marginBottom: Spacing.xl,
  },
  optionsTitle: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.semibold,
    color: Colors.text.primary,
    marginBottom: Spacing.lg,
  },
  optionCard: {
    marginBottom: Spacing.md,
  },
  optionIcon: {
    fontSize: 36,
    marginBottom: Spacing.md,
  },
  optionTitle: {
    fontSize: FontSizes.base,
    fontWeight: FontWeights.semibold,
    color: Colors.text.primary,
    marginBottom: Spacing.sm,
  },
  optionDescription: {
    fontSize: FontSizes.sm,
    color: Colors.text.secondary,
    marginBottom: Spacing.md,
    lineHeight: 20,
  },
  optionButton: {
    width: '100%',
  },
  questionInput: {
    marginVertical: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border.light,
  },
  questionLabel: {
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.semibold,
    color: Colors.text.primary,
    marginBottom: Spacing.md,
  },
  inputField: {
    backgroundColor: Colors.bg.primary,
    borderWidth: 1,
    borderColor: Colors.border.light,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    marginBottom: Spacing.md,
  },
  inputText: {
    color: Colors.text.primary,
    fontSize: FontSizes.base,
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  quickButton: {
    flex: 1,
    marginHorizontal: Spacing.xs,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.bg.tertiary,
    borderWidth: 1,
    borderColor: Colors.border.light,
    alignItems: 'center',
  },
  quickButtonActive: {
    backgroundColor: Colors.primary[600],
    borderColor: Colors.primary[600],
  },
  quickButtonText: {
    color: Colors.text.secondary,
    fontWeight: FontWeights.semibold,
  },
  quickButtonTextActive: {
    color: Colors.text.primary,
  },
  infoSection: {
    marginBottom: Spacing.xl,
  },
  infoTitle: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.semibold,
    color: Colors.text.primary,
    marginBottom: Spacing.lg,
  },
  infoCard: {
    paddingVertical: Spacing.md,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  infoBullet: {
    fontSize: 24,
    marginRight: Spacing.md,
  },
  infoText: {
    color: Colors.text.secondary,
    fontSize: FontSizes.base,
  },
  loadingContainer: {
    alignItems: 'center',
    padding: Spacing.xl,
  },
  loadingText: {
    marginTop: Spacing.lg,
    color: Colors.text.secondary,
    fontSize: FontSizes.base,
  },
});

export default UploadScreen;
