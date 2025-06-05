import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, RefreshControl } from 'react-native';
import api from '../api';
import { Notification } from '@/types';
import { useApp } from '@/context/AppContext';
import { ChevronLeft, Bell, BellOff, Check } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { theme } from '@/constants/theme';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NotificationScreen() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const { notifications, setNotifications, setNotificationCount } = useApp();
  const router = useRouter();

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const res = await api.get<Notification[]>('/notifications/');
      setNotifications(res.data);
    } catch (e) {
      setNotifications([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const markAsRead = async () => {
    try {
      await api.post('/notifications/');
      setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
      setNotificationCount(0);
    } catch (e) {
      console.error('Error marking notifications as read:', e);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchNotifications();
  };

 useEffect(() => {
  let isMounted = true;
  
  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await api.get<Notification[]>('/notifications/');
      if (isMounted) setNotifications(res.data);
    } catch (e) {
      if (isMounted) setNotifications([]);
    } finally {
      if (isMounted) setLoading(false);
    }
  };

  fetchData();

  return () => {
    isMounted = false;
    // Handle cleanup without async/await
    markAsRead().catch(e => console.error('Cleanup error:', e));
  };
}, []);

  const unreadNotifications = notifications.filter(n => !n.is_read && n.id);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => router.back()} 
          style={styles.backButton}
          hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
        >
          <ChevronLeft size={24} color={theme.colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Notifications</Text>
        {unreadNotifications.length > 0 && (
          <TouchableOpacity 
            style={styles.markAllButton}
            onPress={markAsRead}
          >
            <Check size={20} color={theme.colors.primary} />
          </TouchableOpacity>
        )}
      </View>

      {/* Content */}
      <View style={styles.content}>
        {loading ? (
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Loading notifications...</Text>
          </View>
        ) : unreadNotifications.length === 0 ? (
          <View style={styles.emptyContainer}>
            <BellOff size={48} color={theme.colors.gray[400]} style={styles.emptyIcon} />
            <Text style={styles.emptyTitle}>No new notifications</Text>
            <Text style={styles.emptySubtitle}>You're all caught up!</Text>
          </View>
        ) : (
          <FlatList
            data={unreadNotifications}
            keyExtractor={item => item.id?.toString() ?? Math.random().toString()}
            renderItem={({ item }) => (
              <View style={styles.notificationItem}>
                <View style={styles.notificationBadge} />
                <View style={styles.notificationContent}>
                  <Text style={styles.notificationText}>{item.message}</Text>
                  <Text style={styles.dateText}>
                    {new Date(item.created_at).toLocaleString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </Text>
                </View>
              </View>
            )}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                colors={[theme.colors.primary]}
                tintColor={theme.colors.primary}
              />
            }
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray[200],
    position: 'relative',
  },
  backButton: {
    padding: theme.spacing.xs,
  },
  title: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: theme.fontSize.xl,
    color: theme.colors.black,
    textAlign: 'center',
    flex: 1,
  },
  markAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    right: theme.spacing.lg,
    padding: theme.spacing.xs,
  },

  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontFamily: 'Inter-Regular',
    fontSize: theme.fontSize.md,
    color: theme.colors.gray[600],
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: theme.spacing.xxl,
  },
  emptyIcon: {
    marginBottom: theme.spacing.md,
  },
  emptyTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: theme.fontSize.lg,
    color: theme.colors.gray[800],
    marginBottom: theme.spacing.xs,
  },
  emptySubtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: theme.fontSize.md,
    color: theme.colors.gray[600],
  },
  listContainer: {
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.xxl,
  },
  notificationItem: {
    flexDirection: 'row',
    backgroundColor: theme.colors.gray[50],
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    borderLeftWidth: 3,
    borderLeftColor: theme.colors.primary,
  },
  notificationBadge: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.primary,
    marginRight: theme.spacing.sm,
    marginTop: theme.spacing.xs,
  },
  notificationContent: {
    flex: 1,
  },
  notificationText: {
    fontFamily: 'Inter-Medium',
    fontSize: theme.fontSize.md,
    color: theme.colors.gray[900],
    marginBottom: theme.spacing.xs,
    lineHeight: 22,
  },
  dateText: {
    fontFamily: 'Inter-Regular',
    fontSize: theme.fontSize.xs,
    color: theme.colors.black,
  },
});