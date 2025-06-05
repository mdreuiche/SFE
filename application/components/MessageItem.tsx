import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { theme } from '@/constants/theme';
import { formatMessageTime } from '@/utils/formatters';
import { Conversation } from '@/types';
import { useFocusEffect } from '@react-navigation/native';
import { useApp } from '@/context/AppContext';
import { IP } from '../app/api';

type MessageItemProps = {
  conversation: Conversation;
};

export default function MessageItem({ conversation }: MessageItemProps) {
  const router = useRouter();
  const { fetchConversations } = useApp();

  const handlePress = () => {
    router.push(`/conversation/${conversation.receiver_id}`);
  };

  useFocusEffect(
    React.useCallback(() => {
      fetchConversations();
    }, [])
  );

  return (
    <TouchableOpacity 
      style={[
        styles.container,
        conversation.unread_count > 0 && styles.unreadContainer
      ]}
      onPress={handlePress}
      activeOpacity={0.9}
    >
      <View style={styles.avatarContainer}>
        <Image
          source={{
            uri: conversation.receiver_avatar?.startsWith('http')
              ? conversation.receiver_avatar
              : `${IP}${conversation.receiver_avatar}`
          }}
          style={styles.avatar}
          contentFit="cover"
          transition={200}
        />
      </View>
      
      <View style={styles.contentContainer}>
        <View style={styles.header}>
          <Text style={styles.name} numberOfLines={1}>
            {conversation.receiver_fullname}
          </Text>
          <View style={styles.timeBadgeContainer}>
            <Text style={styles.time}>
              {formatMessageTime(conversation.lastMessageTimestamp)}
            </Text>
            {conversation.unread_count > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{conversation.unread_count}</Text>
              </View>
            )}
          </View>
        </View>
        
        <Text 
          style={[
            styles.message,
            conversation.unread_count > 0 && styles.unreadMessage
          ]}
          numberOfLines={2}
        >
          {conversation.lastMessage}
        </Text>
        
        {conversation.product?.image && conversation.product?.title && (
          <View style={styles.productPreview}>
            <Image
              source={{
                uri: conversation.product.image.startsWith('http')
                  ? conversation.product.image
                  : `${IP}${conversation.product.image}`,
              }}
              style={styles.productImage}
              contentFit="cover"
              transition={200}
            />
            <Text style={styles.productTitle} numberOfLines={1}>
              {conversation.product.title}
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.gray[100],
    backgroundColor: theme.colors.white,
  },
  unreadContainer: {
    backgroundColor: 'rgba(0, 122, 255, 0.05)',
  },
  avatarContainer: {
    marginRight: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  contentContainer: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  name: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    color: theme.colors.gray[900],
    flex: 1,
    marginRight: 8,
  },
  timeBadgeContainer: {
    alignItems: 'flex-end',
  },
  time: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: theme.colors.gray[500],
    marginBottom: 2,
  },
  badge: {
    backgroundColor: theme.colors.primary,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: theme.colors.white,
  },
  message: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: theme.colors.gray[600],
    lineHeight: 20,
    marginBottom: 8,
  },
  unreadMessage: {
    color: theme.colors.gray[900],
    fontFamily: 'Inter-Medium',
  },
  productPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  productImage: {
    width: 32,
    height: 32,
    borderRadius: 4,
    marginRight: 8,
  },
  productTitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: theme.colors.gray[700],
    flex: 1,
  },
});