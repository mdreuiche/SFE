import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import api from '../api';
import { Notification } from '@/types';
import { useApp } from '@/context/AppContext';

export default function NotificationScreen() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const {setNotificationCount} = useApp();


  useEffect(() => {
    // 1. Récupère les notifications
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

    // 2. Marque toutes les notifications comme lues
    const markAsRead = async () => {
      try {
        await api.post('/notifications/'); 
      } catch (e) {}
    };

    fetchNotifications();
    markAsRead();
    setNotificationCount(0);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Notifications</Text>
      {loading ? (
        <Text>Chargement...</Text>
      ) : notifications.filter(n => !n.is_read).length === 0 ? (
        <Text style={styles.empty}>Aucune notification non lue.</Text>
      ) : (
        <FlatList
          data={notifications.filter(n => !n.is_read)}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.notificationItem}>
              <Text style={styles.notificationText}>{item.message}</Text>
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
});