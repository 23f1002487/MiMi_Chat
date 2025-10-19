import React from 'react';
import {View, Text, StyleSheet, ScrollView, TouchableOpacity} from 'react-native';
import {useSpaces} from '@/spaces/SpacesContext';
import {Space} from '@/types';

const SpacesScreen: React.FC = () => {
  const {state, switchSpace, getActiveSpaces} = useSpaces();

  const handleSpacePress = (spaceId: string) => {
    switchSpace(spaceId);
  };

  const renderSpace = (space: Space) => (
    <TouchableOpacity
      key={space.id}
      style={[styles.spaceCard, space.isActive && styles.activeSpaceCard]}
      onPress={() => handleSpacePress(space.id)}>
      <Text style={styles.spaceIcon}>{space.icon}</Text>
      <Text style={styles.spaceName}>{space.name}</Text>
      <Text style={styles.spaceDescription}>{space.description}</Text>
      {space.isActive && (
        <View style={styles.activeBadge}>
          <Text style={styles.activeBadgeText}>Active</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Spaces</Text>
        <Text style={styles.subtitle}>
          Switch between different contexts
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.spacesContainer}>
        {state.spaces.map(renderSpace)}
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
  spacesContainer: {
    padding: 16,
  },
  spaceCard: {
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
  activeSpaceCard: {
    borderWidth: 2,
    borderColor: '#1A73E8',
  },
  spaceIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  spaceName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#202124',
    marginBottom: 4,
  },
  spaceDescription: {
    fontSize: 14,
    color: '#5F6368',
  },
  activeBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#1A73E8',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  activeBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
});

export default SpacesScreen;