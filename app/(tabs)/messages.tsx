import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '@/constants/theme';
import MessageItem from '@/components/MessageItem';
import Button from '@/components/Button';
import { mockConversations } from '@/data/mockData';
import { useApp } from '@/context/AppContext';
import { useRouter } from 'expo-router';
import Animated, { FadeIn, SlideInUp, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { MessageSquareX, Search, Filter, Bell, X, Loader } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

// Enhanced theme colors
const enhancedColors = {
  primary: '#7EC8E3', // Indigo
  secondary: '#10B981', // Emerald
  accent: '#8B5CF6', // Violet
  success: '#22C55E', // Green
  warning: '#F59E0B', // Amber
  error: '#EF4444', // Red
  background: {
    light: '#F9FAFB',
    dark: '#1F2937',
  },
  gradient: {
    primary: ['#4F46E5', '#6366F1', '#818CF8'],
    accent: ['#8B5CF6', '#A78BFA', '#C4B5FD'],
  },
};

export default function MessagesScreen() {
  const { isAuthenticated } = useApp();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [filteredConversations, setFilteredConversations] = useState(mockConversations);
  const [activeFilter, setActiveFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [hasNotifications, setHasNotifications] = useState(true);

  // Animation values
  const headerHeight = useSharedValue(60);
  const searchBarOpacity = useSharedValue(0);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Filter conversations based on search query
    if (searchQuery) {
      const filtered = mockConversations.filter(
        conv =>
          conv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          conv.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredConversations(filtered);
    } else {
      setFilteredConversations(mockConversations);
    }
  }, [searchQuery]);

  const navigateToLogin = () => {
    router.push('/auth/login');
  };

  const navigateToNewMessage = () => {
    console.log('Navigate to new message screen');
  };

  const handleSearch = () => {
    searchBarOpacity.value = searchFocused ? withSpring(1) : withSpring(0);
    headerHeight.value = searchFocused ? withSpring(110) : withSpring(60);
  };

  useEffect(() => {
    handleSearch();
  }, [searchFocused]);

  const headerAnimatedStyle = useAnimatedStyle(() => {
    return {
      height: headerHeight.value,
    };
  });

  const searchAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: searchBarOpacity.value,
      transform: [{ translateY: (1 - searchBarOpacity.value) * -20 }],
    };
  });

  const filterConversations = (filterType: React.SetStateAction<string>) => {
    setActiveFilter(filterType);

    switch (filterType) {
      case 'unread':
        setFilteredConversations(mockConversations.filter(conv => conv.unread));
        break;
      case 'recent':
        setFilteredConversations([...mockConversations].sort((a, b) =>
          new Date(b.timestamp) - new Date(a.timestamp)
        ));
        break;
      default:
        setFilteredConversations(mockConversations);
    }
  };

  const renderHeader = () => (
    <Animated.View style={[styles.header, headerAnimatedStyle]}>
      <View style={styles.headerTopRow}>
        <Text style={styles.title}>Messages</Text>

        <View style={styles.headerIcons}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => setSearchFocused(!searchFocused)}
          >
            {searchFocused ? (
              <X size={22} color={theme.colors.gray[700]} />
            ) : (
              <Search size={22} color={theme.colors.gray[700]} />
            )}
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton}>
            <Filter size={22} color={theme.colors.gray[700]} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton}>
            <View>
              <Bell size={22} color={theme.colors.gray[700]} />
              {hasNotifications && <View style={styles.notificationDot} />}
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <Animated.View style={[styles.searchContainer, searchAnimatedStyle]}>
        <View style={styles.searchInputContainer}>
          <Search size={18} color={theme.colors.gray[400]} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search messages..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={theme.colors.gray[400]}
            autoFocus={searchFocused}
          />
          {searchQuery !== '' && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <X size={18} color={theme.colors.gray[400]} />
            </TouchableOpacity>
          )}
        </View>
      </Animated.View>
    </Animated.View>
  );

  const renderFilters = () => (
    <View style={styles.filtersContainer}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filtersScrollContent}>
        <TouchableOpacity
          style={[styles.filterChip, activeFilter === 'all' && styles.activeFilterChip]}
          onPress={() => filterConversations('all')}
        >
          <Text style={[styles.filterChipText, activeFilter === 'all' && styles.activeFilterChipText]}>All</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterChip, activeFilter === 'unread' && styles.activeFilterChip]}
          onPress={() => filterConversations('unread')}
        >
          <Text style={[styles.filterChipText, activeFilter === 'unread' && styles.activeFilterChipText]}>Unread</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterChip, activeFilter === 'recent' && styles.activeFilterChip]}
          onPress={() => filterConversations('recent')}
        >
          <Text style={[styles.filterChipText, activeFilter === 'recent' && styles.activeFilterChipText]}>Recent</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterChip, activeFilter === 'archived' && styles.activeFilterChip]}
          onPress={() => filterConversations('archived')}
        >
          <Text style={[styles.filterChipText, activeFilter === 'archived' && styles.activeFilterChipText]}>Archived</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );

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
          <LinearGradient colors={enhancedColors.gradient.accent} style={styles.iconGradient}>
            <MessageSquareX size={40} color="#fff" />
          </LinearGradient>

          <Text style={styles.authTitle}>No messages yet</Text>
          <Text style={styles.authText}>
            Log in to view your messages and communicate with sellers
          </Text>

          <LinearGradient
            colors={enhancedColors.gradient.primary}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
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
          {renderFilters()}

          <FlatList
            data={filteredConversations}
            renderItem={({ item, index }) => (
              <Animated.View entering={SlideInUp.delay(index * 100).duration(400)}>
                <MessageItem conversation={item} />
              </Animated.View>
            )}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />

          <TouchableOpacity style={styles.fabButton} onPress={navigateToNewMessage}>
            <LinearGradient colors={enhancedColors.gradient.primary} style={styles.fabGradient}>
              <Text style={styles.fabIcon}>+</Text>
            </LinearGradient>
          </TouchableOpacity>
        </>
      ) : (
        <Animated.View entering={FadeIn.duration(400)} style={styles.emptyContainer}>
          <LinearGradient colors={enhancedColors.gradient.accent} style={styles.iconGradient}>
            <MessageSquareX size={40} color="#fff" />
          </LinearGradient>

          <Text style={styles.emptyTitle}>No messages yet</Text>
          <Text style={styles.emptyText}>
            When you start conversations with sellers, they'll appear here
          </Text>

          <LinearGradient
            colors={enhancedColors.gradient.primary}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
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
    backgroundColor: enhancedColors.background.light,
  },
  header: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray[200],
    backgroundColor: theme.colors.white,
    overflow: 'hidden',
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    padding: 8,
    marginLeft: 8,
    borderRadius: 8,
    backgroundColor: theme.colors.gray[100],
  },
  title: {
    fontFamily: 'Poppins-Bold',
    fontSize: theme.fontSize.xl,
    color: enhancedColors.background.dark,
  },
  searchContainer: {
    marginTop: theme.spacing.md,
    paddingBottom: theme.spacing.md,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.gray[100],
    borderRadius: 12,
    paddingHorizontal: theme.spacing.md,
    height: 40,
  },
  searchIcon: {
    marginRight: theme.spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Inter-Regular',
    fontSize: theme.fontSize.sm,
    color: theme.colors.gray[800],
    height: '100%',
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
    color: enhancedColors.background.dark,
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
    color: enhancedColors.primary,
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
    color: '#fff',
    fontFamily: 'Poppins-SemiBold',
  },
  newMessageButton: {
    backgroundColor: 'transparent',
    borderWidth: 0,
    width: '100%',
  },
  newMessageButtonText: {
    color: '#fff',
    fontFamily: 'Poppins-SemiBold',
  },
  fabButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    elevation: 5,
    shadowColor: enhancedColors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  fabGradient: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fabIcon: {
    fontSize: 30,
    color: '#fff',
    fontWeight: 'bold',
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
  notificationDot: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: enhancedColors.error,
  },
  filtersContainer: {
    paddingVertical: theme.spacing.md,
    backgroundColor: theme.colors.white,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray[200],
  },
  filtersScrollContent: {
    paddingHorizontal: theme.spacing.lg,
    gap: theme.spacing.sm,
    flexDirection: 'row',
  },
  filterChip: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: 20,
    backgroundColor: theme.colors.gray[100],
    marginRight: theme.spacing.sm,
  },
  activeFilterChip: {
    backgroundColor: enhancedColors.accent,
  },
  filterChipText: {
    fontFamily: 'Inter-Medium',
    fontSize: theme.fontSize.sm,
    color: theme.colors.gray[700],
  },
  activeFilterChipText: {
    color: theme.colors.white,
  },
});