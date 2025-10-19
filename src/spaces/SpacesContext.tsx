import React, {createContext, useContext, useReducer, ReactNode} from 'react';
import {Space, SpaceType, Contact, PrivacySettings, PresenceState} from '@/types';

// Initial Spaces Configuration
const initialSpaces: Space[] = [
  {
    id: 'office',
    type: 'office',
    name: '🧑‍💼 Office Space',
    icon: 'briefcase',
    description: 'Work-focused collaboration',
    isActive: false,
    contacts: [],
    notifications: [],
    privacySettings: {
      visibility: 'contacts',
      allowCalls: true,
      allowMessages: true,
      muteNotifications: false,
      archiveChats: false,
      blockUsers: [],
    },
    presenceState: {
      status: 'online',
      lastSeen: new Date(),
    },
  },
  {
    id: 'family',
    type: 'family',
    name: '👨‍👩‍👧‍👦 Family & Friends',
    icon: 'heart',
    description: 'Personal & private chats',
    isActive: false,
    contacts: [],
    notifications: [],
    privacySettings: {
      visibility: 'private',
      allowCalls: true,
      allowMessages: true,
      muteNotifications: false,
      archiveChats: false,
      blockUsers: [],
    },
    presenceState: {
      status: 'online',
      lastSeen: new Date(),
    },
  },
  {
    id: 'vendor',
    type: 'vendor',
    name: '🤝 Vendor Space',
    icon: 'handshake',
    description: 'Vendor interaction hub',
    isActive: false,
    contacts: [],
    notifications: [],
    privacySettings: {
      visibility: 'contacts',
      allowCalls: false,
      allowMessages: true,
      muteNotifications: true,
      archiveChats: true,
      blockUsers: [],
    },
    presenceState: {
      status: 'away',
      lastSeen: new Date(),
    },
  },
  {
    id: 'community',
    type: 'community',
    name: '🌐 Community Space',
    icon: 'users',
    description: 'Public & interest-based engagement',
    isActive: false,
    contacts: [],
    notifications: [],
    privacySettings: {
      visibility: 'public',
      allowCalls: true,
      allowMessages: true,
      muteNotifications: false,
      archiveChats: false,
      blockUsers: [],
    },
    presenceState: {
      status: 'online',
      lastSeen: new Date(),
    },
  },
  {
    id: 'general',
    type: 'general',
    name: '💬 General Space',
    icon: 'message-circle',
    description: 'Unified all-in-one mode',
    isActive: true,
    contacts: [],
    notifications: [],
    privacySettings: {
      visibility: 'contacts',
      allowCalls: true,
      allowMessages: true,
      muteNotifications: false,
      archiveChats: false,
      blockUsers: [],
    },
    presenceState: {
      status: 'online',
      lastSeen: new Date(),
    },
  },
];

// Action Types
type SpacesAction =
  | {type: 'SWITCH_SPACE'; payload: {spaceId: string}}
  | {type: 'ACTIVATE_MULTIPLE_SPACES'; payload: {spaceIds: string[]}}
  | {type: 'UPDATE_SPACE_PRIVACY'; payload: {spaceId: string; settings: PrivacySettings}}
  | {type: 'UPDATE_PRESENCE'; payload: {spaceId: string; presence: PresenceState}}
  | {type: 'ADD_CONTACT_TO_SPACE'; payload: {spaceId: string; contact: Contact}}
  | {type: 'REMOVE_CONTACT_FROM_SPACE'; payload: {spaceId: string; contactId: string}}
  | {type: 'RESET_SPACES'};

// State Interface
interface SpacesState {
  spaces: Space[];
  activeSpaceIds: string[];
  currentSpaceId: string;
}

// Initial State
const initialState: SpacesState = {
  spaces: initialSpaces,
  activeSpaceIds: ['general'],
  currentSpaceId: 'general',
};

// Reducer
const spacesReducer = (state: SpacesState, action: SpacesAction): SpacesState => {
  switch (action.type) {
    case 'SWITCH_SPACE':
      return {
        ...state,
        currentSpaceId: action.payload.spaceId,
        activeSpaceIds: [action.payload.spaceId],
        spaces: state.spaces.map(space => ({
          ...space,
          isActive: space.id === action.payload.spaceId,
        })),
      };

    case 'ACTIVATE_MULTIPLE_SPACES':
      return {
        ...state,
        activeSpaceIds: action.payload.spaceIds,
        spaces: state.spaces.map(space => ({
          ...space,
          isActive: action.payload.spaceIds.includes(space.id),
        })),
      };

    case 'UPDATE_SPACE_PRIVACY':
      return {
        ...state,
        spaces: state.spaces.map(space =>
          space.id === action.payload.spaceId
            ? {...space, privacySettings: action.payload.settings}
            : space,
        ),
      };

    case 'UPDATE_PRESENCE':
      return {
        ...state,
        spaces: state.spaces.map(space =>
          space.id === action.payload.spaceId
            ? {...space, presenceState: action.payload.presence}
            : space,
        ),
      };

    case 'ADD_CONTACT_TO_SPACE':
      return {
        ...state,
        spaces: state.spaces.map(space =>
          space.id === action.payload.spaceId
            ? {...space, contacts: [...space.contacts, action.payload.contact]}
            : space,
        ),
      };

    case 'REMOVE_CONTACT_FROM_SPACE':
      return {
        ...state,
        spaces: state.spaces.map(space =>
          space.id === action.payload.spaceId
            ? {
                ...space,
                contacts: space.contacts.filter(c => c.id !== action.payload.contactId),
              }
            : space,
        ),
      };

    case 'RESET_SPACES':
      return initialState;

    default:
      return state;
  }
};

// Context
interface SpacesContextType {
  state: SpacesState;
  switchSpace: (spaceId: string) => void;
  activateMultipleSpaces: (spaceIds: string[]) => void;
  updateSpacePrivacy: (spaceId: string, settings: PrivacySettings) => void;
  updatePresence: (spaceId: string, presence: PresenceState) => void;
  addContactToSpace: (spaceId: string, contact: Contact) => void;
  removeContactFromSpace: (spaceId: string, contactId: string) => void;
  getActiveSpaces: () => Space[];
  getCurrentSpace: () => Space | undefined;
  resetSpaces: () => void;
}

const SpacesContext = createContext<SpacesContextType | undefined>(undefined);

// Provider Component
interface SpacesProviderProps {
  children: ReactNode;
}

export const SpacesProvider: React.FC<SpacesProviderProps> = ({children}) => {
  const [state, dispatch] = useReducer(spacesReducer, initialState);

  const switchSpace = (spaceId: string) => {
    dispatch({type: 'SWITCH_SPACE', payload: {spaceId}});
  };

  const activateMultipleSpaces = (spaceIds: string[]) => {
    dispatch({type: 'ACTIVATE_MULTIPLE_SPACES', payload: {spaceIds}});
  };

  const updateSpacePrivacy = (spaceId: string, settings: PrivacySettings) => {
    dispatch({type: 'UPDATE_SPACE_PRIVACY', payload: {spaceId, settings}});
  };

  const updatePresence = (spaceId: string, presence: PresenceState) => {
    dispatch({type: 'UPDATE_PRESENCE', payload: {spaceId, presence}});
  };

  const addContactToSpace = (spaceId: string, contact: Contact) => {
    dispatch({type: 'ADD_CONTACT_TO_SPACE', payload: {spaceId, contact}});
  };

  const removeContactFromSpace = (spaceId: string, contactId: string) => {
    dispatch({type: 'REMOVE_CONTACT_FROM_SPACE', payload: {spaceId, contactId}});
  };

  const getActiveSpaces = (): Space[] => {
    return state.spaces.filter(space => state.activeSpaceIds.includes(space.id));
  };

  const getCurrentSpace = (): Space | undefined => {
    return state.spaces.find(space => space.id === state.currentSpaceId);
  };

  const resetSpaces = () => {
    dispatch({type: 'RESET_SPACES'});
  };

  const value: SpacesContextType = {
    state,
    switchSpace,
    activateMultipleSpaces,
    updateSpacePrivacy,
    updatePresence,
    addContactToSpace,
    removeContactFromSpace,
    getActiveSpaces,
    getCurrentSpace,
    resetSpaces,
  };

  return <SpacesContext.Provider value={value}>{children}</SpacesContext.Provider>;
};

// Hook
export const useSpaces = (): SpacesContextType => {
  const context = useContext(SpacesContext);
  if (context === undefined) {
    throw new Error('useSpaces must be used within a SpacesProvider');
  }
  return context;
};