import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ImageBackground,
  Animated,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import Card from '../components/Card';
import { Colors, Spacing, FontSizes, FontWeights, BorderRadius } from '../utils/theme';
import { healthCheck } from '../services/api';

const { width, height } = Dimensions.get('window');

const LandingScreen = ({ navigation }) => {
  const [fadeAnim] = React.useState(new Animated.Value(0));
  const [scaleAnim] = React.useState(new Animated.Value(0.9));
  const [backendStatus, setBackendStatus] = useState('checking');

  useEffect(() => {
    // Fade and scale animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();

    // Check backend health
    checkBackendStatus();
  }, []);

  const checkBackendStatus = async () => {
    try {
      await healthCheck();
      setBackendStatus('connected');
    } catch (error) {
      setBackendStatus('disconnected');
    }
  };

  const features = [
    {
      icon: '📄',
      title: 'Smart Extraction',
      description: 'Upload PDF or DOCX files and extract important information instantly',
    },
    {
      icon: '🎯',
      title: 'AI-Powered MCQs',
      description: 'Generate custom multiple-choice questions from any document',
    },
    {
      icon: '⚡',
      title: 'Lightning Fast',
      description: 'Process documents in seconds with advanced algorithms',
    },
    {
      icon: '💾',
      title: 'Save & Track',
      description: 'Keep your generated content organized and accessible anytime',
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header with gradient effect */}
        <Animated.View
          style={[
            styles.headerSection,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <View style={styles.logoContainer}>
            <Text style={styles.logo}>📚</Text>
          </View>

          <Text style={styles.title}>MCQ Master</Text>
          <Text style={styles.subtitle}>
            Transform Your Documents Into Learning Materials
          </Text>

          {/* Backend Status */}
          <View
            style={[
              styles.statusBadge,
              {
                backgroundColor:
                  backendStatus === 'connected'
                    ? Colors.success
                    : Colors.warning,
              },
            ]}
          >
            <View
              style={[
                styles.statusDot,
                {
                  backgroundColor:
                    backendStatus === 'connected'
                      ? Colors.success
                      : Colors.warning,
                },
              ]}
            />
            <Text style={styles.statusText}>
              {backendStatus === 'connected'
                ? 'Backend Connected'
                : 'Backend Checking...'}
            </Text>
          </View>
        </Animated.View>

        {/* CTA Button */}
        <View style={styles.ctaSection}>
          <Button
            title="Get Started"
            onPress={() => navigation.navigate('Upload')}
            size="lg"
            variant="primary"
            style={styles.ctaButton}
            titleStyle={{ fontSize: FontSizes.lg }}
          />

          <Text style={styles.ctaSubtext}>
            Or explore features below
          </Text>
        </View>

        {/* Features Grid */}
        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>Why MCQ Master?</Text>

          {features.map((feature, index) => (
            <Card key={index} variant="outline" style={styles.featureCard}>
              <Text style={styles.featureIcon}>{feature.icon}</Text>
              <Text style={styles.featureTitle}>{feature.title}</Text>
              <Text style={styles.featureDescription}>
                {feature.description}
              </Text>
            </Card>
          ))}
        </View>

        {/* How It Works */}
        <View style={styles.howItWorksSection}>
          <Text style={styles.sectionTitle}>How It Works</Text>

          <View style={styles.stepsContainer}>
            {[
              { number: '1', title: 'Upload', desc: 'Select your PDF or DOCX file' },
              { number: '2', title: 'Process', desc: 'AI analyzes the content' },
              { number: '3', title: 'Generate', desc: 'Creates MCQs automatically' },
              { number: '4', title: 'Download', desc: 'Get your results' },
            ].map((step, index) => (
              <View key={index} style={styles.stepCard}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{step.number}</Text>
                </View>
                <View style={styles.stepContent}>
                  <Text style={styles.stepTitle}>{step.title}</Text>
                  <Text style={styles.stepDescription}>{step.desc}</Text>
                </View>
                {index < 3 && <View style={styles.stepArrow} />}
              </View>
            ))}
          </View>
        </View>

        {/* Footer CTA */}
        <View style={styles.footerSection}>
          <Text style={styles.footerText}>
            Ready to transform your learning?
          </Text>
          <Button
            title="Start Now"
            onPress={() => navigation.navigate('Upload')}
            variant="primary"
            size="md"
            style={styles.footerButton}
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
  scrollContent: {
    paddingBottom: Spacing.xl,
  },
  headerSection: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xl,
    alignItems: 'center',
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius['2xl'],
    backgroundColor: Colors.bg.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
    ...Colors.shadow.lg,
  },
  logo: {
    fontSize: 48,
  },
  title: {
    fontSize: FontSizes['3xl'],
    fontWeight: FontWeights.bold,
    color: Colors.text.primary,
    marginBottom: Spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: FontSizes.lg,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginBottom: Spacing.lg,
    lineHeight: 28,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    marginTop: Spacing.md,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: BorderRadius.full,
    marginRight: Spacing.sm,
  },
  statusText: {
    color: Colors.text.primary,
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.semibold,
  },
  ctaSection: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  ctaButton: {
    width: '100%',
    marginBottom: Spacing.md,
  },
  ctaSubtext: {
    textAlign: 'center',
    color: Colors.text.tertiary,
    fontSize: FontSizes.sm,
  },
  featuresSection: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSizes['2xl'],
    fontWeight: FontWeights.bold,
    color: Colors.text.primary,
    marginBottom: Spacing.lg,
  },
  featureCard: {
    marginBottom: Spacing.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
  },
  featureIcon: {
    fontSize: 36,
    marginBottom: Spacing.md,
  },
  featureTitle: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.semibold,
    color: Colors.text.primary,
    marginBottom: Spacing.sm,
  },
  featureDescription: {
    fontSize: FontSizes.sm,
    color: Colors.text.secondary,
    lineHeight: 20,
  },
  howItWorksSection: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  stepsContainer: {
    backgroundColor: Colors.bg.secondary,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    ...Colors.shadow.md,
  },
  stepCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  stepNumber: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.primary[600],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  stepNumberText: {
    color: Colors.text.primary,
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.bold,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: FontSizes.base,
    fontWeight: FontWeights.semibold,
    color: Colors.text.primary,
    marginBottom: Spacing.xs,
  },
  stepDescription: {
    fontSize: FontSizes.sm,
    color: Colors.text.secondary,
  },
  stepArrow: {
    width: 2,
    height: 40,
    backgroundColor: Colors.border.light,
    marginLeft: Spacing.lg,
  },
  footerSection: {
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
  },
  footerText: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.semibold,
    color: Colors.text.primary,
    marginBottom: Spacing.md,
    textAlign: 'center',
  },
  footerButton: {
    width: '100%',
  },
});

export default LandingScreen;
