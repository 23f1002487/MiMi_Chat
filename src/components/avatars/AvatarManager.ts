import {Avatar, EmotionType, AnimationState, AvatarStyle} from '@/types';

export class AvatarManager {
  private avatars: Map<string, Avatar> = new Map();

  createAvatar(userId: string, style: AvatarStyle = 'modern'): Avatar {
    const avatar: Avatar = {
      id: `avatar_${userId}_${Date.now()}`,
      userId,
      baseStyle: style,
      currentEmotion: 'neutral',
      animationState: 'idle',
    };

    this.avatars.set(userId, avatar);
    return avatar;
  }

  updateAvatarEmotion(userId: string, emotion: EmotionType): Avatar | null {
    const avatar = this.avatars.get(userId);
    if (!avatar) return null;

    const updatedAvatar: Avatar = {
      ...avatar,
      currentEmotion: emotion,
      animationState: this.getAnimationForEmotion(emotion),
    };

    this.avatars.set(userId, updatedAvatar);
    return updatedAvatar;
  }

  updateAnimationState(userId: string, state: AnimationState): Avatar | null {
    const avatar = this.avatars.get(userId);
    if (!avatar) return null;

    const updatedAvatar: Avatar = {
      ...avatar,
      animationState: state,
    };

    this.avatars.set(userId, updatedAvatar);
    return updatedAvatar;
  }

  getAvatar(userId: string): Avatar | null {
    return this.avatars.get(userId) || null;
  }

  changeAvatarStyle(userId: string, style: AvatarStyle): Avatar | null {
    const avatar = this.avatars.get(userId);
    if (!avatar) return null;

    const updatedAvatar: Avatar = {
      ...avatar,
      baseStyle: style,
    };

    this.avatars.set(userId, updatedAvatar);
    return updatedAvatar;
  }

  private getAnimationForEmotion(emotion: EmotionType): AnimationState {
    const animationMap: Record<EmotionType, AnimationState> = {
      happy: 'talking',
      sad: 'idle',
      angry: 'talking',
      surprised: 'listening',
      neutral: 'idle',
      stressed: 'thinking',
      excited: 'talking',
    };

    return animationMap[emotion] || 'idle';
  }

  getEmotionIntensityScale(emotion: EmotionType): number {
    const intensityMap: Record<EmotionType, number> = {
      happy: 1.2,
      sad: 0.9,
      angry: 1.3,
      surprised: 1.4,
      neutral: 1.0,
      stressed: 1.1,
      excited: 1.5,
    };

    return intensityMap[emotion] || 1.0;
  }

  getAvatarAnimationDuration(state: AnimationState): number {
    const durationMap: Record<AnimationState, number> = {
      idle: 0,
      talking: 500,
      listening: 1000,
      thinking: 2000,
    };

    return durationMap[state] || 0;
  }

  getAllAvatars(): Avatar[] {
    return Array.from(this.avatars.values());
  }

  deleteAvatar(userId: string): boolean {
    return this.avatars.delete(userId);
  }

  clearAllAvatars(): void {
    this.avatars.clear();
  }
}