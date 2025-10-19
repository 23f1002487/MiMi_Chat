import React, {createContext, useContext, useState, useEffect, useCallback, ReactNode} from 'react';
import {Message, MessageType, MessageStatus, EmotionData} from '@/types';

// Messaging Configuration
const MESSAGING_CONFIG = {
  socketUrl: 'ws://localhost:3000',
  reconnectInterval: 5000,
  maxReconnectAttempts: 5,
  messageTimeout: 30000,
  enableEncryption: true,
};

// Messaging State
interface MessagingState {
  isConnected: boolean;
  messages: Message[];
  pendingMessages: Message[];
  isReconnecting: boolean;
  reconnectAttempts: number;
  lastError: string | null;
}

// Messaging Context Type
interface MessagingContextType {
  state: MessagingState;
  sendMessage: (
    receiverId: string,
    spaceId: string,
    content: string,
    type: MessageType,
    emotionData?: EmotionData
  ) => Promise<boolean>;
  deleteMessage: (messageId: string) => Promise<boolean>;
  markMessageAsRead: (messageId: string) => void;
  getMessagesBySpace: (spaceId: string) => Message[];
  getMessagesByContact: (contactId: string) => Message[];
  clearMessages: () => void;
  connect: () => Promise<boolean>;
  disconnect: () => void;
}

const initialState: MessagingState = {
  isConnected: false,
  messages: [],
  pendingMessages: [],
  isReconnecting: false,
  reconnectAttempts: 0,
  lastError: null,
};

const MessagingContext = createContext<MessagingContextType | undefined>(undefined);

// Provider Component
interface MessagingProviderProps {
  children: ReactNode;
}

export const MessagingProvider: React.FC<MessagingProviderProps> = ({children}) => {
  const [state, setState] = useState<MessagingState>(initialState);
  const [socket, setSocket] = useState<WebSocket | null>(null);

  const connect = useCallback(async (): Promise<boolean> => {
    try {
      console.log('Connecting to messaging server...');
      
      // Simulate WebSocket connection
      // In production, use: new WebSocket(MESSAGING_CONFIG.socketUrl)
      setState(prev => ({
        ...prev,
        isConnected: true,
        reconnectAttempts: 0,
        lastError: null,
      }));
      
      return true;
    } catch (error) {
      setState(prev => ({
        ...prev,
        isConnected: false,
        lastError: error instanceof Error ? error.message : 'Connection failed',
      }));
      return false;
    }
  }, []);

  const disconnect = useCallback(() => {
    if (socket) {
      socket.close();
      setSocket(null);
    }
    
    setState(prev => ({
      ...prev,
      isConnected: false,
    }));
  }, [socket]);

  const sendMessage = async (
    receiverId: string,
    spaceId: string,
    content: string,
    type: MessageType,
    emotionData?: EmotionData
  ): Promise<boolean> => {
    if (!state.isConnected) {
      console.warn('Not connected to messaging server');
      return false;
    }

    try {
      const message: Message = {
        id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        senderId: 'current_user', // Would be replaced with actual user ID
        receiverId,
        spaceId,
        content,
        type,
        timestamp: new Date(),
        isEncrypted: MESSAGING_CONFIG.enableEncryption,
        emotionData,
        status: 'sending',
      };

      // Add to pending messages
      setState(prev => ({
        ...prev,
        pendingMessages: [...prev.pendingMessages, message],
      }));

      // Simulate sending
      await new Promise(resolve => setTimeout(resolve, 500));

      // Move to messages and update status
      setState(prev => ({
        ...prev,
        messages: [...prev.messages, {...message, status: 'sent'}],
        pendingMessages: prev.pendingMessages.filter(m => m.id !== message.id),
      }));

      return true;
    } catch (error) {
      console.error('Failed to send message:', error);
      return false;
    }
  };

  const deleteMessage = async (messageId: string): Promise<boolean> => {
    try {
      setState(prev => ({
        ...prev,
        messages: prev.messages.filter(m => m.id !== messageId),
      }));
      return true;
    } catch (error) {
      console.error('Failed to delete message:', error);
      return false;
    }
  };

  const markMessageAsRead = (messageId: string) => {
    setState(prev => ({
      ...prev,
      messages: prev.messages.map(msg =>
        msg.id === messageId ? {...msg, status: 'read'} : msg
      ),
    }));
  };

  const getMessagesBySpace = (spaceId: string): Message[] => {
    return state.messages.filter(msg => msg.spaceId === spaceId);
  };

  const getMessagesByContact = (contactId: string): Message[] => {
    return state.messages.filter(
      msg => msg.senderId === contactId || msg.receiverId === contactId
    );
  };

  const clearMessages = () => {
    setState(prev => ({
      ...prev,
      messages: [],
      pendingMessages: [],
    }));
  };

  useEffect(() => {
    // Auto-connect on mount
    connect();

    return () => {
      disconnect();
    };
  }, [connect, disconnect]);

  const value: MessagingContextType = {
    state,
    sendMessage,
    deleteMessage,
    markMessageAsRead,
    getMessagesBySpace,
    getMessagesByContact,
    clearMessages,
    connect,
    disconnect,
  };

  return <MessagingContext.Provider value={value}>{children}</MessagingContext.Provider>;
};

// Hook
export const useMessaging = (): MessagingContextType => {
  const context = useContext(MessagingContext);
  if (context === undefined) {
    throw new Error('useMessaging must be used within a MessagingProvider');
  }
  return context;
};