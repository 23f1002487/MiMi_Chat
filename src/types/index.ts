// Core Space Types
export type SpaceType = 'office' | 'family' | 'vendor' | 'community' | 'general';

export interface Space {
  id: string;
  type: SpaceType;
  name: string;
  icon: string;
  description: string;
  isActive: boolean;
  contacts: Contact[];
  notifications: Notification[];
  privacySettings: PrivacySettings;
  presenceState: PresenceState;
}

// Contact Types
export interface Contact {
  id: string;
  name: string;
  avatar?: string;
  phoneNumber?: string;
  email?: string;
  spaceIds: string[];
  lastSeen?: Date;
  isOnline: boolean;
  emotionalState?: EmotionalState;
}

// Message Types
export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  spaceId: string;
  content: string;
  type: MessageType;
  timestamp: Date;
  isEncrypted: boolean;
  emotionData?: EmotionData;
  attachments?: Attachment[];
  status: MessageStatus;
}

export type MessageType = 'text' | 'voice' | 'video' | 'image' | 'file';
export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read';

// Emotion Types
export interface EmotionData {
  emotion: EmotionType;
  confidence: number;
  source: 'voice' | 'face' | 'text';
  timestamp: Date;
}

export type EmotionType = 'happy' | 'sad' | 'angry' | 'surprised' | 'neutral' | 'stressed' | 'excited';

export interface EmotionalState {
  currentEmotion: EmotionType;
  confidence: number;
  history: EmotionData[];
}

// Avatar Types
export interface Avatar {
  id: string;
  userId: string;
  baseStyle: AvatarStyle;
  currentEmotion: EmotionType;
  animationState: AnimationState;
}

export type AvatarStyle = 'modern' | 'classic' | 'minimal' | 'expressive';
export type AnimationState = 'idle' | 'talking' | 'listening' | 'thinking';

// Privacy & Settings Types
export interface PrivacySettings {
  visibility: 'public' | 'contacts' | 'private';
  allowCalls: boolean;
  allowMessages: boolean;
  muteNotifications: boolean;
  archiveChats: boolean;
  blockUsers: string[];
}

export interface PresenceState {
  status: 'online' | 'away' | 'busy' | 'offline';
  lastSeen: Date;
  customMessage?: string;
}

// Notification Types
export interface Notification {
  id: string;
  spaceId: string;
  type: NotificationType;
  title: string;
  content: string;
  timestamp: Date;
  isRead: boolean;
  actionData?: any;
}

export type NotificationType = 'message' | 'call' | 'space_update' | 'system';

// Attachment Types
export interface Attachment {
  id: string;
  type: 'image' | 'video' | 'audio' | 'document';
  url: string;
  filename: string;
  size: number;
  thumbnail?: string;
}

// AI Core Types
export interface AICapabilities {
  textSummarization: boolean;
  emotionDetection: boolean;
  voiceAnalysis: boolean;
  faceRecognition: boolean;
  isOfflineCapable: boolean;
}

export interface SummaryResult {
  id: string;
  originalText: string;
  summary: string;
  confidence: number;
  timestamp: Date;
}

// Storage Types
export interface StorageConfig {
  encryptionEnabled: boolean;
  cloudSyncEnabled: boolean;
  localStoragePath: string;
  maxCacheSize: number;
}

// Navigation Types
export type RootStackParamList = {
  Home: undefined;
  SpaceSelector: undefined;
  Chat: { contactId: string; spaceId: string };
  Profile: { userId: string };
  Settings: undefined;
  AISettings: undefined;
};

export type BottomTabParamList = {
  Chats: undefined;
  Spaces: undefined;
  AI: undefined;
  Profile: undefined;
};