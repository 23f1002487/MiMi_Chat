import React, {useEffect, useState} from 'react';
import {View, StyleSheet, Animated} from 'react-native';
import {Avatar, EmotionType, AnimationState} from '@/types';

interface EmotionalAvatarProps {
  avatar: Avatar;
  size?: number;
  animated?: boolean;
}

export const EmotionalAvatar: React.FC<EmotionalAvatarProps> = ({
  avatar,
  size = 80,
  animated = true,
}) => {
  const [scaleAnim] = useState(new Animated.Value(1));
  const [rotateAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    if (animated) {
      startAnimation(avatar.currentEmotion, avatar.animationState);
    }
  }, [avatar.currentEmotion, avatar.animationState, animated]);

  const startAnimation = (emotion: EmotionType, state: AnimationState) => {
    if (state === 'talking') {
      // Pulsing animation for talking
      Animated.loop(
        Animated.sequence([
          Animated.timing(scaleAnim, {
            toValue: 1.1,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 1.0,
            duration: 500,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else if (state === 'thinking') {
      // Gentle rotation for thinking
      Animated.loop(
        Animated.sequence([
          Animated.timing(rotateAnim, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
          }),
          Animated.timing(rotateAnim, {
            toValue: 0,
            duration: 2000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  };

  const getEmotionColor = (emotion: EmotionType): string => {
    const emotionColors = {
      happy: '#FFD700',
      sad: '#4169E1',
      angry: '#FF4444',
      surprised: '#FF8C00',
      neutral: '#808080',
      stressed: '#800080',
      excited: '#FF1493',
    };
    return emotionColors[emotion];
  };

  const getEmotionGradient = (emotion: EmotionType): string[] => {
    const gradients = {
      happy: ['#FFD700', '#FFA500'],
      sad: ['#4169E1', '#1E90FF'],
      angry: ['#FF4444', '#FF0000'],
      surprised: ['#FF8C00', '#FFD700'],
      neutral: ['#808080', '#A9A9A9'],
      stressed: ['#800080', '#9370DB'],
      excited: ['#FF1493', '#FF69B4'],
    };
    return gradients[emotion];
  };

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '15deg'],
  });

  return (
    <Animated.View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          transform: [{scale: scaleAnim}, {rotate}],
        },
      ]}>
      <View
        style={[
          styles.avatar,
          {
            backgroundColor: getEmotionColor(avatar.currentEmotion),
            width: size,
            height: size,
            borderRadius: size / 2,
          },
        ]}>
        <View style={styles.face}>
          {renderFace(avatar.currentEmotion, avatar.animationState)}
        </View>
      </View>
      
      {/* Emotion indicator ring */}
      <View
        style={[
          styles.emotionRing,
          {
            width: size + 8,
            height: size + 8,
            borderRadius: (size + 8) / 2,
            borderColor: getEmotionColor(avatar.currentEmotion),
          },
        ]}
      />
    </Animated.View>
  );
};

const renderFace = (emotion: EmotionType, state: AnimationState) => {
  // Simple emoji-like face rendering
  const faces = {
    happy: '😊',
    sad: '😢',
    angry: '😠',
    surprised: '😮',
    neutral: '😐',
    stressed: '😰',
    excited: '🤩',
  };

  return (
    <View style={styles.emoji}>
      {/* In production, this would be replaced with custom SVG or Lottie animations */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatar: {
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  face: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 40,
  },
  emotionRing: {
    position: 'absolute',
    borderWidth: 2,
    opacity: 0.6,
  },
});