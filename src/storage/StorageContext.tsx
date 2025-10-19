import React, {createContext, useContext, useState, useEffect, ReactNode} from 'react';
import {StorageConfig} from '@/types';

// Storage Configuration
const STORAGE_CONFIG: StorageConfig = {
  encryptionEnabled: true,
  cloudSyncEnabled: false,
  localStoragePath: '/mimi-chat-data',
  maxCacheSize: 100 * 1024 * 1024, // 100MB
};

// Storage State
interface StorageState {
  isInitialized: boolean;
  config: StorageConfig;
  syncStatus: 'idle' | 'syncing' | 'synced' | 'error';
  lastSyncTime: Date | null;
  cacheSize: number;
  lastError: string | null;
}

// Storage Context Type
interface StorageContextType {
  state: StorageState;
  saveData: <T>(key: string, data: T) => Promise<boolean>;
  getData: <T>(key: string) => Promise<T | null>;
  deleteData: (key: string) => Promise<boolean>;
  clearAllData: () => Promise<boolean>;
  syncToCloud: () => Promise<boolean>;
  updateConfig: (config: Partial<StorageConfig>) => void;
  getCacheSize: () => Promise<number>;
  clearCache: () => Promise<boolean>;
}

const initialState: StorageState = {
  isInitialized: false,
  config: STORAGE_CONFIG,
  syncStatus: 'idle',
  lastSyncTime: null,
  cacheSize: 0,
  lastError: null,
};

const StorageContext = createContext<StorageContextType | undefined>(undefined);

// Provider Component
interface StorageProviderProps {
  children: ReactNode;
}

export const StorageProvider: React.FC<StorageProviderProps> = ({children}) => {
  const [state, setState] = useState<StorageState>(initialState);

  useEffect(() => {
    initializeStorage();
  }, []);

  const initializeStorage = async () => {
    try {
      // Initialize AsyncStorage or other storage mechanism
      console.log('Initializing storage...');
      
      const cacheSize = await calculateCacheSize();
      
      setState(prev => ({
        ...prev,
        isInitialized: true,
        cacheSize,
      }));
    } catch (error) {
      setState(prev => ({
        ...prev,
        lastError: error instanceof Error ? error.message : 'Storage initialization failed',
      }));
    }
  };

  const saveData = async <T,>(key: string, data: T): Promise<boolean> => {
    try {
      const jsonData = JSON.stringify(data);
      
      // In production, use AsyncStorage.setItem or EncryptedStorage
      // await AsyncStorage.setItem(key, jsonData);
      
      console.log(`Saved data for key: ${key}`);
      return true;
    } catch (error) {
      console.error(`Failed to save data for key ${key}:`, error);
      return false;
    }
  };

  const getData = async <T,>(key: string): Promise<T | null> => {
    try {
      // In production, use AsyncStorage.getItem or EncryptedStorage
      // const jsonData = await AsyncStorage.getItem(key);
      
      // Simulated data retrieval
      console.log(`Retrieved data for key: ${key}`);
      return null;
    } catch (error) {
      console.error(`Failed to get data for key ${key}:`, error);
      return null;
    }
  };

  const deleteData = async (key: string): Promise<boolean> => {
    try {
      // In production, use AsyncStorage.removeItem
      // await AsyncStorage.removeItem(key);
      
      console.log(`Deleted data for key: ${key}`);
      return true;
    } catch (error) {
      console.error(`Failed to delete data for key ${key}:`, error);
      return false;
    }
  };

  const clearAllData = async (): Promise<boolean> => {
    try {
      // In production, use AsyncStorage.clear()
      // await AsyncStorage.clear();
      
      setState(prev => ({
        ...prev,
        cacheSize: 0,
      }));
      
      console.log('Cleared all data');
      return true;
    } catch (error) {
      console.error('Failed to clear all data:', error);
      return false;
    }
  };

  const syncToCloud = async (): Promise<boolean> => {
    if (!state.config.cloudSyncEnabled) {
      console.warn('Cloud sync is disabled');
      return false;
    }

    try {
      setState(prev => ({
        ...prev,
        syncStatus: 'syncing',
      }));

      // Simulate cloud sync
      await new Promise(resolve => setTimeout(resolve, 2000));

      setState(prev => ({
        ...prev,
        syncStatus: 'synced',
        lastSyncTime: new Date(),
      }));

      return true;
    } catch (error) {
      setState(prev => ({
        ...prev,
        syncStatus: 'error',
        lastError: error instanceof Error ? error.message : 'Cloud sync failed',
      }));
      return false;
    }
  };

  const updateConfig = (config: Partial<StorageConfig>) => {
    setState(prev => ({
      ...prev,
      config: {
        ...prev.config,
        ...config,
      },
    }));
  };

  const getCacheSize = async (): Promise<number> => {
    const size = await calculateCacheSize();
    setState(prev => ({
      ...prev,
      cacheSize: size,
    }));
    return size;
  };

  const clearCache = async (): Promise<boolean> => {
    try {
      // Clear cache files, thumbnails, etc.
      setState(prev => ({
        ...prev,
        cacheSize: 0,
      }));
      
      console.log('Cache cleared');
      return true;
    } catch (error) {
      console.error('Failed to clear cache:', error);
      return false;
    }
  };

  const calculateCacheSize = async (): Promise<number> => {
    // Simulate cache size calculation
    return Math.floor(Math.random() * 50 * 1024 * 1024); // Random size up to 50MB
  };

  const value: StorageContextType = {
    state,
    saveData,
    getData,
    deleteData,
    clearAllData,
    syncToCloud,
    updateConfig,
    getCacheSize,
    clearCache,
  };

  return <StorageContext.Provider value={value}>{children}</StorageContext.Provider>;
};

// Hook
export const useStorage = (): StorageContextType => {
  const context = useContext(StorageContext);
  if (context === undefined) {
    throw new Error('useStorage must be used within a StorageProvider');
  }
  return context;
};