import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import api from '../api';
import { Notification } from '@/types';
import { useApp } from '@/context/AppContext';
import { ChevronLeft } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function NotificationScreen() {
  // const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const { notifications, setNotifications, setNotificationCount } = useApp();
  const router = useRouter();

  // Function to mark all notifications as read
  const markAsRead = async () => {
    try {
      await api.post('/notifications/');
      // Optionally update local state to mark all as read
      setNotifications(prev =>
        prev.map(n => ({ ...n, is_read: true }))
      );
      setNotificationCount(0);
    } catch (e) {
      // handle error if needed
    }
  };

  useEffect(() => {
    // 1. Récupère les notifications au montage
    const fetchNotifications = async () => {
      try {
        setLoading(true);
        const res = await api.get<Notification[]>('/notifications/');
        setNotifications(res.data);
      } catch (e) {
        setNotifications([]);
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();

    // Marque comme lues quand on quitte la page
    return () => {
      markAsRead();
    };
  }, []);

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <ChevronLeft size={24} color="#000" />
      </TouchableOpacity>
      <Text style={styles.title}>Notifications</Text>
      {loading ? (
        <Text>Chargement...</Text>
      ) : notifications.filter(n => !n.is_read).length === 0 ? (
        <Text style={styles.empty}>Aucune notification non lue.</Text>
      ) : (
        <FlatList
          data={notifications.filter(n => !n.is_read && n.id)}
          keyExtractor={item => item.id?.toString() ?? Math.random().toString()}
          renderItem={({ item }) => (
            <View style={[
              styles.notificationItem,
              { backgroundColor: '#e6f7ff' }
            ]}>
              <Text style={[
                styles.notificationText,
                { fontWeight: 'bold' }
              ]}>
                {item.message}
              </Text>
              <Text style={styles.dateText}>{new Date(item.created_at).toLocaleString()}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  empty: { color: '#888', textAlign: 'center', marginTop: 32 },
  notificationItem: {
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  notificationText: { fontSize: 16 },
  dateText: { fontSize: 12, color: '#888', marginTop: 4 },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 16,
    padding: 8,
    borderRadius: 50,
    backgroundColor: '#f2f2f2',
  },
});