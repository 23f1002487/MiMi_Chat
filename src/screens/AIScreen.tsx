import React, {useState} from 'react';
import {View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput} from 'react-native';
import {useAI} from '@/ai-core/AIContext';

const AIScreen: React.FC = () => {
  const {state, analyzeEmotion, summarizeText} = useAI();
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState<string>('');

  const handleAnalyzeEmotion = async () => {
    if (!inputText.trim()) return;
    
    const emotion = await analyzeEmotion(inputText, 'text');
    if (emotion) {
      setResult(`Emotion: ${emotion.emotion}\nConfidence: ${(emotion.confidence * 100).toFixed(1)}%`);
    }
  };

  const handleSummarize = async () => {
    if (!inputText.trim()) return;
    
    const summary = await summarizeText(inputText);
    if (summary) {
      setResult(`Summary:\n${summary.summary}\n\nConfidence: ${(summary.confidence * 100).toFixed(1)}%`);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>AI Features</Text>
        <Text style={styles.subtitle}>
          {state.isInitialized ? 'Offline AI Ready' : 'Initializing...'}
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🎭 Emotion Detection</Text>
          <Text style={styles.cardDescription}>
            Analyze emotions from text, voice, or facial expressions
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>📝 Text Summarization</Text>
          <Text style={styles.cardDescription}>
            Get quick summaries of long conversations
          </Text>
        </View>

        <View style={styles.testSection}>
          <Text style={styles.sectionTitle}>Test AI Features</Text>
          
          <TextInput
            style={styles.input}
            placeholder="Enter text to analyze..."
            multiline
            numberOfLines={4}
            value={inputText}
            onChangeText={setInputText}
          />

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.button} onPress={handleAnalyzeEmotion}>
              <Text style={styles.buttonText}>Analyze Emotion</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.button} onPress={handleSummarize}>
              <Text style={styles.buttonText}>Summarize</Text>
            </TouchableOpacity>
          </View>

          {result ? (
            <View style={styles.resultBox}>
              <Text style={styles.resultText}>{result}</Text>
            </View>
          ) : null}

          {state.isProcessing && (
            <Text style={styles.processingText}>Processing...</Text>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  header: {
    backgroundColor: '#1A73E8',
    padding: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#E8F0FE',
  },
  content: {
    padding: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#202124',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: '#5F6368',
  },
  testSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#202124',
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E8EAED',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    flex: 1,
    backgroundColor: '#1A73E8',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  resultBox: {
    backgroundColor: '#E8F0FE',
    padding: 16,
    borderRadius: 8,
    marginTop: 16,
  },
  resultText: {
    fontSize: 14,
    color: '#202124',
    lineHeight: 20,
  },
  processingText: {
    textAlign: 'center',
    color: '#1A73E8',
    marginTop: 16,
    fontSize: 16,
  },
});

export default AIScreen;