import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '@/constants/theme';
import MessageItem from '@/components/MessageItem';
import Button from '@/components/Button';
import { useApp } from '@/context/AppContext';
import { useRouter, useLocalSearchParams } from 'expo-router';
import Animated, { FadeIn, SlideInUp, useSharedValue, withSpring } from 'react-native-reanimated';
import { MessageSquareX, Loader, ChevronLeft } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Conversation } from '@/types';

// Enhanced blue colors from your theme
const enhancedColors = {
  primary: theme.colors.primary,
  background: {
    light: theme.colors.white,
    dark: theme.colors.gray[900],
  },
  gradient: {
    primary: [theme.colors.primary, theme.colors.secondary],
    accent: [theme.colors.accent, '#4FC3F7'],
  },
  error: theme.colors.error,
};

export default function MessagesScreen() {
  const router = useRouter();
  const { from } = useLocalSearchParams();
  const [searchQuery] = useState('');
  const [searchFocused] = useState(false);
  const { conversations, fetchConversations, isAuthenticated } = useApp();
  const [filteredConversations, setFilteredConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing] = useState(false);

  // Animation values
  const headerHeight = useSharedValue(60);
  const searchBarOpacity = useSharedValue(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (searchQuery) {
      const filtered = conversations.filter(
        conv =>
          conv.receiver_fullname?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          conv.lastMessage?.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredConversations(filtered);
    } else {
      setFilteredConversations(conversations);
    }
  }, [searchQuery, conversations]);

  const navigateToLogin = () => {
    router.push('/auth/login');
  };

  const navigateToNewMessage = () => {
    router.push('/');
  };

  const handleSearch = () => {
    searchBarOpacity.value = searchFocused ? withSpring(1) : withSpring(0);
    headerHeight.value = searchFocused ? withSpring(110) : withSpring(60);
  };

  useEffect(() => {
    handleSearch();
  }, [searchFocused]);

  const handleGoBack = () => {
    if (from === 'profile') {
      router.push('/profile');
    } else {
      router.back();
    }
  };
  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.headerContent}>
        <TouchableOpacity style={styles.backButton} onPress={handleGoBack}>
          <ChevronLeft size={24} color={theme.colors.primary} />
        </TouchableOpacity>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Messages</Text>
        </View>
      </View>
    </View>
  );

  useEffect(() => {
    fetchConversations();
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        {renderHeader()}
        <View style={styles.loadingContainer}>
          <Animated.View entering={FadeIn.duration(400)} style={styles.loadingContent}>
            <Loader size={40} color={enhancedColors.primary} style={styles.loadingSpinner} />
            <Text style={styles.loadingText}>Loading messages...</Text>
          </Animated.View>
        </View>
      </SafeAreaView>
    );
  }

  if (!isAuthenticated) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        {renderHeader()}
        <Animated.View entering={FadeIn.duration(400)} style={styles.authContainer}>
          <LinearGradient colors={enhancedColors.gradient.accent as [string, string]} style={styles.iconGradient}>
            <MessageSquareX size={40} color="#fff" />
          </LinearGradient>
          <Text style={styles.authTitle}>No messages yet</Text>
          <Text style={styles.authText}>
            Log in to view your messages and communicate with sellers
          </Text>
          <LinearGradient
            colors={enhancedColors.gradient.primary as [string, string]}
            style={styles.gradientButton}
          >
            <Button
              title="Log in"
              onPress={navigateToLogin}
              size="large"
              style={styles.authButton}
              textStyle={styles.authButtonText}
            />
          </LinearGradient>
        </Animated.View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {renderHeader()}

      {filteredConversations.length > 0 ? (
        <>
          <FlatList
            data={filteredConversations}
            renderItem={({ item, index }) => (
              <Animated.View entering={SlideInUp.delay(index * 100).duration(400)}>
                <MessageItem conversation={item} />
              </Animated.View>
            )}
            keyExtractor={(item, index) => item.receiver_id ? item.receiver_id.toString() : index.toString()}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={fetchConversations} />
            }
          />
        </>
      ) : (
        <Animated.View entering={FadeIn.duration(400)} style={styles.emptyContainer}>
          <LinearGradient colors={enhancedColors.gradient.accent as [string, string]} style={styles.iconGradient}>
            <MessageSquareX size={40} color="#fff" />
          </LinearGradient>
          <Text style={styles.emptyTitle}>No messages found</Text>
          <Text style={styles.emptyText}>
            When you start conversations with sellers, they'll appear here
          </Text>
          <LinearGradient
            colors={enhancedColors.gradient.primary as [string, string]}
            style={styles.gradientButton}
          >
            <Button
              title="Start a conversation"
              onPress={navigateToNewMessage}
              size="large"
              style={styles.newMessageButton}
              textStyle={styles.newMessageButtonText}
            />
          </LinearGradient>
        </Animated.View>
      )}
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.white,
  },
  header: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray[200],
    backgroundColor: theme.colors.white,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: theme.spacing.sm,
  },
  titleContainer: {
    flex: 1,
    alignItems: 'flex-end',
  },
  title: {
    fontFamily: 'Poppins-Bold',
    fontSize: theme.fontSize.xl,
    color: theme.colors.black,
  },
  listContent: {
    paddingBottom: theme.spacing.xxl,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.xl,
  },
  iconGradient: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  emptyTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: theme.fontSize.lg,
    color: theme.colors.black,
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  emptyText: {
    fontFamily: 'Inter-Regular',
    fontSize: theme.fontSize.md,
    color: theme.colors.gray[600],
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: theme.spacing.xl,
  },
  authContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.xl,
  },
  authTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: theme.fontSize.lg,
    color: theme.colors.primary,
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  authText: {
    fontFamily: 'Inter-Regular',
    fontSize: theme.fontSize.md,
    color: theme.colors.gray[600],
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: theme.spacing.xl,
  },
  gradientButton: {
    borderRadius: 12,
    width: '80%',
    overflow: 'hidden',
  },
  authButton: {
    backgroundColor: 'transparent',
    borderWidth: 0,
    width: '100%',
  },
  authButtonText: {
    color: theme.colors.white,
    fontFamily: 'Poppins-SemiBold',
  },
  newMessageButton: {
    backgroundColor: 'transparent',
    borderWidth: 0,
    width: '100%',
  },
  newMessageButtonText: {
    color: theme.colors.white,
    fontFamily: 'Poppins-SemiBold',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingContent: {
    alignItems: 'center',
  },
  loadingSpinner: {
    marginBottom: theme.spacing.md,
  },
  loadingText: {
    fontFamily: 'Inter-Medium',
    fontSize: theme.fontSize.md,
    color: theme.colors.gray[600],
  },
});