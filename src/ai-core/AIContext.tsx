import React, {createContext, useContext, useState, useEffect, ReactNode} from 'react';
import {EmotionData, EmotionType, SummaryResult, AICapabilities} from '@/types';

// AI Configuration
const AI_CONFIG = {
  offlineMode: true,
  emotionConfidenceThreshold: 0.7,
  summaryMinLength: 50,
  maxSummaryLength: 150,
  enableVoiceAnalysis: true,
  enableFaceRecognition: true,
  enableTextAnalysis: true,
};

// AI Context State
interface AIState {
  isInitialized: boolean;
  capabilities: AICapabilities;
  isProcessing: boolean;
  lastError: string | null;
}

// AI Context Type
interface AIContextType {
  state: AIState;
  analyzeEmotion: (input: string | ArrayBuffer, type: 'voice' | 'face' | 'text') => Promise<EmotionData | null>;
  summarizeText: (text: string) => Promise<SummaryResult | null>;
  initializeAI: () => Promise<boolean>;
  resetAI: () => void;
}

const initialState: AIState = {
  isInitialized: false,
  capabilities: {
    textSummarization: true,
    emotionDetection: true,
    voiceAnalysis: true,
    faceRecognition: true,
    isOfflineCapable: true,
  },
  isProcessing: false,
  lastError: null,
};

const AIContext = createContext<AIContextType | undefined>(undefined);

// Provider Component
interface AIProviderProps {
  children: ReactNode;
}

export const AIProvider: React.FC<AIProviderProps> = ({children}) => {
  const [state, setState] = useState<AIState>(initialState);

  const initializeAI = async (): Promise<boolean> => {
    try {
      setState(prev => ({...prev, isProcessing: true, lastError: null}));
      
      // Simulate AI initialization
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setState(prev => ({
        ...prev,
        isInitialized: true,
        isProcessing: false,
      }));
      
      return true;
    } catch (error) {
      setState(prev => ({
        ...prev,
        isProcessing: false,
        lastError: error instanceof Error ? error.message : 'AI initialization failed',
      }));
      return false;
    }
  };

  const analyzeEmotion = async (
    input: string | ArrayBuffer,
    type: 'voice' | 'face' | 'text'
  ): Promise<EmotionData | null> => {
    if (!state.isInitialized) {
      console.warn('AI not initialized');
      return null;
    }

    try {
      setState(prev => ({...prev, isProcessing: true}));

      // Simulate emotion analysis
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const emotions: EmotionType[] = ['happy', 'sad', 'angry', 'surprised', 'neutral', 'stressed', 'excited'];
      const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
      const confidence = Math.random() * 0.4 + 0.6; // 0.6 to 1.0

      const emotionData: EmotionData = {
        emotion: randomEmotion,
        confidence,
        source: type,
        timestamp: new Date(),
      };

      setState(prev => ({...prev, isProcessing: false}));
      return emotionData;
    } catch (error) {
      setState(prev => ({
        ...prev,
        isProcessing: false,
        lastError: error instanceof Error ? error.message : 'Emotion analysis failed',
      }));
      return null;
    }
  };

  const summarizeText = async (text: string): Promise<SummaryResult | null> => {
    if (!state.isInitialized) {
      console.warn('AI not initialized');
      return null;
    }

    if (text.length < AI_CONFIG.summaryMinLength) {
      return null;
    }

    try {
      setState(prev => ({...prev, isProcessing: true}));

      // Simulate text summarization
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Simple summarization simulation
      const sentences = text.split('.').filter(s => s.trim().length > 0);
      const summary = sentences.slice(0, Math.ceil(sentences.length / 3)).join('. ') + '.';
      
      const result: SummaryResult = {
        id: `summary_${Date.now()}`,
        originalText: text,
        summary: summary.substring(0, AI_CONFIG.maxSummaryLength),
        confidence: Math.random() * 0.3 + 0.7, // 0.7 to 1.0
        timestamp: new Date(),
      };

      setState(prev => ({...prev, isProcessing: false}));
      return result;
    } catch (error) {
      setState(prev => ({
        ...prev,
        isProcessing: false,
        lastError: error instanceof Error ? error.message : 'Text summarization failed',
      }));
      return null;
    }
  };

  const resetAI = () => {
    setState(initialState);
  };

  useEffect(() => {
    // Auto-initialize AI on component mount
    initializeAI();
  }, []);

  const value: AIContextType = {
    state,
    analyzeEmotion,
    summarizeText,
    initializeAI,
    resetAI,
  };

  return <AIContext.Provider value={value}>{children}</AIContext.Provider>;
};

// Hook
export const useAI = (): AIContextType => {
  const context = useContext(AIContext);
  if (context === undefined) {
    throw new Error('useAI must be used within an AIProvider');
  }
  return context;
};