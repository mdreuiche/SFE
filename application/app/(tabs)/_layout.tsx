import { Tabs } from 'expo-router';
import { Platform, View, StyleSheet, Text } from 'react-native';
import { Home as HomeIcon, Search as SearchIcon, MessageSquare as MessageIcon, User as UserIcon, Plus as PlusIcon } from 'lucide-react-native';
import { theme } from '@/constants/theme';
import { BlurView } from 'expo-blur';
import React from 'react';
import { useApp } from '@/context/AppContext';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false, // Supprime les titres des onglets
        tabBarActiveTintColor: theme.colors.black,
        tabBarInactiveTintColor: theme.colors.gray[500],
        tabBarStyle: styles.tabBar,
        tabBarBackground: () => (Platform.OS === 'ios' ? <BlurBackground /> : null),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ color, size }) => <HomeIcon size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          tabBarIcon: ({ color, size }) => <SearchIcon size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="post"
        options={{
          tabBarIcon: () => <PostButton />,
        }}
      />
      <Tabs.Screen
        name="messages"
        options={{
          tabBarIcon: ({ color, size }) => <MessagesTabIcon color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ color, size }) => <UserIcon size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}

function BlurBackground() {
  return (
    <BlurView
      tint="light"
      intensity={80}
      style={StyleSheet.absoluteFill}
    />
  );
}

function PostButton() {
  return (
    <View style={styles.postButton}>
      <PlusIcon size={24} color="white" />
    </View>
  );
}

function MessagesTabIcon({ color, size }: { color: string; size: number }) {
  const { conversations } = useApp();
  // Calcule le nombre de conversations avec des messages non lus
  const unreadCount = conversations.filter(conv => conv.unread_count > 0).length;

  return (
    <View>
      <MessageIcon size={size} color={color} />
      {unreadCount > 0 && (
        <View
          style={{
            position: 'absolute',
            top: -4,
            right: -8,
            backgroundColor: 'red',
            borderRadius: 8,
            minWidth: 16,
            height: 16,
            justifyContent: 'center',
            alignItems: 'center',
            paddingHorizontal: 4,
            zIndex: 1,
          }}
        >
          <Text style={{ color: 'white', fontSize: 10, fontWeight: 'bold' }}>
            {unreadCount}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: Platform.OS === 'ios' ? 88 : 64,
    backgroundColor: theme.colors.white,
    borderTopWidth: 1,
    borderTopColor: theme.colors.gray[200],
  },
  postButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Platform.OS === 'ios' ? 20 : 0,
  },
});
