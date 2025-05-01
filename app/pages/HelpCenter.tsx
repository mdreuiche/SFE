import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '@/constants/theme';
import { MaterialIcons } from '@expo/vector-icons'; // Icon set

export default function HelpCenterScreen() {
  const helpArticles = [
    { id: 1, title: 'How to list an item?', icon: 'upload-file' },
    { id: 2, title: 'How to buy an item?', icon: 'shopping-cart' },
    { id: 3, title: 'How to contact support?', icon: 'support-agent' },
    { id: 4, title: 'Return and refund policies', icon: 'sync-alt' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={styles.header}>
        <Text style={styles.title}>Help Center</Text>
      </Animated.View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {helpArticles.map((article) => (
          <TouchableOpacity
            key={article.id}
            style={styles.card}
            activeOpacity={0.8}
            onPress={() => {
              // Handle article click
            }}
          >
            <MaterialIcons name={article.icon} size={24} color={theme.colors.primary} style={styles.icon} />
            <Text style={styles.articleTitle}>{article.title}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.white,
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray[200],
    backgroundColor: theme.colors.white,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: theme.colors.primary,
  },
  scrollContent: {
    padding: 16,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.gray[100],
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  icon: {
    marginRight: 12,
  },
  articleTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.colors.gray[800],
  },
});
