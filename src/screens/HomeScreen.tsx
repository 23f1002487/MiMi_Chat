import React from 'react';
import {View, Text, StyleSheet, FlatList, TouchableOpacity} from 'react-native';
import {useSpaces} from '@/spaces/SpacesContext';
import {useMessaging} from '@/messaging/MessagingContext';

const HomeScreen: React.FC = () => {
  const {state: spacesState, getCurrentSpace} = useSpaces();
  const {state: messagingState, getMessagesBySpace} = useMessaging();
  
  const currentSpace = getCurrentSpace();
  const messages = currentSpace ? getMessagesBySpace(currentSpace.id) : [];

  const renderChatItem = ({item}: {item: any}) => (
    <TouchableOpacity style={styles.chatItem}>
      <View style={styles.avatarPlaceholder} />
      <View style={styles.chatInfo}>
        <Text style={styles.contactName}>Contact Name</Text>
        <Text style={styles.lastMessage}>Last message preview...</Text>
      </View>
      <View style={styles.chatMeta}>
        <Text style={styles.timestamp}>10:30 AM</Text>
        <View style={styles.unreadBadge}>
          <Text style={styles.unreadText}>2</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>MiMi Chat</Text>
        <Text style={styles.subtitle}>
          {currentSpace?.name || 'General Space'}
        </Text>
        <View style={styles.connectionStatus}>
          <View
            style={[
              styles.statusDot,
              {backgroundColor: messagingState.isConnected ? '#4CAF50' : '#FF4444'},
            ]}
          />
          <Text style={styles.statusText}>
            {messagingState.isConnected ? 'Connected' : 'Disconnected'}
          </Text>
        </View>
      </View>

      {/* Chat List */}
      <FlatList
        data={messages}
        renderItem={renderChatItem}
        keyExtractor={(item, index) => `chat_${index}`}
        contentContainerStyle={styles.chatList}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No chats yet</Text>
            <Text style={styles.emptySubtext}>
              Start a conversation in your current space
            </Text>
          </View>
        }
      />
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
    marginBottom: 8,
  },
  connectionStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 14,
    color: '#E8F0FE',
  },
  chatList: {
    paddingVertical: 8,
  },
  chatItem: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E8EAED',
  },
  avatarPlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#1A73E8',
    marginRight: 12,
  },
  chatInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  contactName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#202124',
    marginBottom: 4,
  },
  lastMessage: {
    fontSize: 14,
    color: '#5F6368',
  },
  chatMeta: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  timestamp: {
    fontSize: 12,
    color: '#5F6368',
    marginBottom: 4,
  },
  unreadBadge: {
    backgroundColor: '#1A73E8',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    minWidth: 20,
    alignItems: 'center',
  },
  unreadText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#5F6368',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 16,
    color: '#9E9E9E',
    textAlign: 'center',
  },
});

export default HomeScreen;