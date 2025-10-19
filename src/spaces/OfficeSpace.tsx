import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, FlatList} from 'react-native';
import {Contact, Space} from '@/types';

interface OfficeSpaceProps {
  space: Space;
  onContactPress: (contact: Contact) => void;
  onAddContact: () => void;
}

export const OfficeSpace: React.FC<OfficeSpaceProps> = ({
  space,
  onContactPress,
  onAddContact,
}) => {
  const renderContact = ({item}: {item: Contact}) => (
    <TouchableOpacity
      style={styles.contactItem}
      onPress={() => onContactPress(item)}>
      <View style={styles.contactInfo}>
        <Text style={styles.contactName}>{item.name}</Text>
        <Text style={styles.contactStatus}>
          {item.isOnline ? 'Online' : 'Offline'}
        </Text>
      </View>
      <View style={[
        styles.statusIndicator,
        {backgroundColor: item.isOnline ? '#4CAF50' : '#9E9E9E'}
      ]} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{space.name}</Text>
        <Text style={styles.description}>{space.description}</Text>
        <Text style={styles.mode}>Professional Mode Active</Text>
      </View>

      <View style={styles.featuresContainer}>
        <Text style={styles.featuresTitle}>Office Features:</Text>
        <Text style={styles.feature}>• Work-focused notifications</Text>
        <Text style={styles.feature}>• Professional tone adjustment</Text>
        <Text style={styles.feature}>• Meeting integration</Text>
        <Text style={styles.feature}>• Task management</Text>
      </View>

      <View style={styles.contactsContainer}>
        <View style={styles.contactsHeader}>
          <Text style={styles.contactsTitle}>Work Contacts</Text>
          <TouchableOpacity style={styles.addButton} onPress={onAddContact}>
            <Text style={styles.addButtonText}>+ Add</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={space.contacts}
          renderItem={renderContact}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No work contacts yet</Text>
          }
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 16,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1A73E8',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: '#5F6368',
    marginBottom: 4,
  },
  mode: {
    fontSize: 14,
    color: '#1A73E8',
    fontWeight: '600',
  },
  featuresContainer: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  featuresTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#202124',
    marginBottom: 12,
  },
  feature: {
    fontSize: 14,
    color: '#5F6368',
    marginBottom: 4,
  },
  contactsContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  contactsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  contactsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#202124',
  },
  addButton: {
    backgroundColor: '#1A73E8',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E8EAED',
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#202124',
  },
  contactStatus: {
    fontSize: 14,
    color: '#5F6368',
    marginTop: 2,
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  emptyText: {
    textAlign: 'center',
    color: '#9E9E9E',
    fontSize: 16,
    marginTop: 32,
  },
});