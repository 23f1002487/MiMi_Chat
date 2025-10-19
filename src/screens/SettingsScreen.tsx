import React from 'react';
import {View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch} from 'react-native';
import {useStorage} from '@/storage/StorageContext';

const SettingsScreen: React.FC = () => {
  const {state, updateConfig, clearCache} = useStorage();
  const [encryptionEnabled, setEncryptionEnabled] = React.useState(state.config.encryptionEnabled);
  const [cloudSyncEnabled, setCloudSyncEnabled] = React.useState(state.config.cloudSyncEnabled);

  const handleEncryptionToggle = (value: boolean) => {
    setEncryptionEnabled(value);
    updateConfig({encryptionEnabled: value});
  };

  const handleCloudSyncToggle = (value: boolean) => {
    setCloudSyncEnabled(value);
    updateConfig({cloudSyncEnabled: value});
  };

  const handleClearCache = async () => {
    await clearCache();
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Security</Text>
          
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>End-to-End Encryption</Text>
            <Switch
              value={encryptionEnabled}
              onValueChange={handleEncryptionToggle}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Storage & Sync</Text>
          
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Cloud Sync</Text>
            <Switch
              value={cloudSyncEnabled}
              onValueChange={handleCloudSyncToggle}
            />
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Cache Size:</Text>
            <Text style={styles.infoValue}>
              {(state.cacheSize / (1024 * 1024)).toFixed(2)} MB
            </Text>
          </View>

          <TouchableOpacity style={styles.button} onPress={handleClearCache}>
            <Text style={styles.buttonText}>Clear Cache</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Offline AI</Text>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Emotion Detection:</Text>
            <Text style={[styles.infoValue, styles.enabledText]}>Enabled</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Text Summarization:</Text>
            <Text style={[styles.infoValue, styles.enabledText]}>Enabled</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Info</Text>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Version:</Text>
            <Text style={styles.infoValue}>1.0.0</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Build:</Text>
            <Text style={styles.infoValue}>Beta</Text>
          </View>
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
  content: {
    padding: 16,
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#202124',
    marginBottom: 16,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  settingLabel: {
    fontSize: 16,
    color: '#202124',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  infoLabel: {
    fontSize: 16,
    color: '#5F6368',
  },
  infoValue: {
    fontSize: 16,
    color: '#202124',
    fontWeight: '500',
  },
  enabledText: {
    color: '#4CAF50',
  },
  button: {
    backgroundColor: '#FF4444',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default SettingsScreen;