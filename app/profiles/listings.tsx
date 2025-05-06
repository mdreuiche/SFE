import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { theme } from '@/constants/theme';
import { ShoppingBag, Edit, Trash2, Clock, CheckCircle, Plus } from 'lucide-react-native';
import Animated, { FadeIn, FadeInRight, SlideInDown } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';

// Sample data
const listingsData = [
  {
    id: '1',
    title: 'Vintage Camera',
    price: '$120',
    status: 'active',
    image: 'https://th.bing.com/th/id/OIP.eaNqv9KRZvsaSe4AAR-tjAHaE8?cb=iwp1&rs=1&pid=ImgDetMain',
    views: 142,
    date: '2 days ago'
  },
  {
    id: '2',
    title: 'Leather Jacket',
    price: '$85',
    status: 'draft',
    image: 'https://th.bing.com/th/id/OIP.Ylginy0403mC9tYI2zNz7gHaHa?cb=iwp1&rs=1&pid=ImgDetMain',
    date: '1 week ago'
  },
  {
    id: '3',
    title: 'Wireless Headphones',
    price: '$65',
    status: 'sold',
    image: 'https://th.bing.com/th/id/OIP.162XgA3LgtEP8dEewA6ETAHaHa?cb=iwp1&rs=1&pid=ImgDetMain',
    date: '3 weeks ago'
  },
];

export default function ListingsScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('active');
  const [refreshing, setRefreshing] = useState(false);

  const filteredListings = listingsData.filter(item => 
    activeTab === 'all' ? true : item.status === activeTab
  );

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const renderItem = ({ item, index }) => (
    <Animated.View 
      style={styles.listingCard}
      entering={FadeInRight.delay(index * 100)}
    >
      <Image 
        source={{ uri: item.image }} 
        style={styles.listingImage}
        contentFit="cover"
      />
      
      <View style={styles.listingDetails}>
        <Text style={styles.listingTitle}>{item.title}</Text>
        <Text style={styles.listingPrice}>{item.price}</Text>
        
        <View style={styles.listingMeta}>
          {item.status === 'active' && (
            <>
              <Text style={styles.listingViews}>{item.views} views</Text>
              <View style={[styles.statusBadge, { backgroundColor: '#E3F2FD' }]}>
                <Text style={[styles.statusText, { color: theme.colors.primary }]}>Active</Text>
              </View>
            </>
          )}
          {item.status === 'draft' && (
            <View style={[styles.statusBadge, { backgroundColor: '#FFF3E0' }]}>
              <Clock size={14} color="#FFA000" />
              <Text style={[styles.statusText, { color: '#FFA000' }]}>Draft</Text>
            </View>
          )}
          {item.status === 'sold' && (
            <View style={[styles.statusBadge, { backgroundColor: '#E8F5E9' }]}>
              <CheckCircle size={14} color="#4CAF50" />
              <Text style={[styles.statusText, { color: '#4CAF50' }]}>Sold</Text>
            </View>
          )}
        </View>
      </View>
      
      <View style={styles.listingActions}>
        {item.status !== 'sold' && (
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push(`/listings/edit/${item.id}`);
            }}
          >
            <Edit size={18} color={theme.colors.gray[500]} />
          </TouchableOpacity>
        )}
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            // Delete functionality
          }}
        >
          <Trash2 size={18} color={theme.colors.error} />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <Animated.View 
        style={styles.header}
        entering={FadeIn.duration(300)}
      >
        <Text style={styles.headerTitle}>My Listings</Text>
        <TouchableOpacity
          style={styles.createButton}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.push('/listings/create');
          }}
        >
          <LinearGradient
            colors={['#6E45E2', '#88D3CE']}
            style={styles.createButtonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Plus size={20} color="white" />
            <Text style={styles.createButtonText}>New Listing</Text>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>

      {/* Tabs */}
      <Animated.View 
        style={styles.tabContainer}
        entering={FadeIn.delay(150)}
      >
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabScroll}
        >
          {['all', 'active', 'draft', 'sold'].map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tabButton,
                activeTab === tab && styles.activeTabButton
              ]}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setActiveTab(tab);
              }}
            >
              <Text style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText
              ]}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </Animated.View>

      {/* Listings */}
      <FlatList
        data={filteredListings}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        refreshing={refreshing}
        onRefresh={onRefresh}
        ListEmptyComponent={
          <Animated.View 
            style={styles.emptyState}
            entering={SlideInDown.duration(500)}
          >
            <ShoppingBag size={48} color={theme.colors.gray[300]} />
            <Text style={styles.emptyTitle}>No {activeTab} listings</Text>
            <Text style={styles.emptyText}>
              {activeTab === 'draft' 
                ? 'You have no draft listings' 
                : activeTab === 'sold'
                ? 'Your sold items will appear here'
                : 'Start selling your items today!'}
            </Text>
          </Animated.View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.light,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
  },
  headerTitle: {
    fontFamily: 'Poppins-Bold',
    fontSize: 28,
    color: theme.colors.black,
  },
  createButton: {
    borderRadius: 20,
    overflow: 'hidden',
    ...theme.shadow.small,
  },
  createButtonGradient: {
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
  },
  createButtonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: theme.colors.white,
    marginLeft: theme.spacing.sm,
  },
  tabContainer: {
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray[200],
  },
  tabScroll: {
    paddingHorizontal: theme.spacing.lg,
  },
  tabButton: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    marginRight: theme.spacing.sm,
  },
  activeTabButton: {
    borderBottomWidth: 3,
    borderBottomColor: theme.colors.primary,
  },
  tabText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: theme.colors.gray[600],
  },
  activeTabText: {
    color: theme.colors.primary,
    fontFamily: 'Inter-SemiBold',
  },
  listContainer: {
    padding: theme.spacing.lg,
  },
  listingCard: {
    flexDirection: 'row',
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    ...theme.shadow.small,
  },
  listingImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  listingDetails: {
    flex: 1,
    marginLeft: theme.spacing.md,
    justifyContent: 'space-between',
  },
  listingTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: theme.colors.black,
  },
  listingPrice: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    color: theme.colors.primary,
    marginVertical: 4,
  },
  listingMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  listingViews: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: theme.colors.gray[500],
    marginRight: theme.spacing.sm,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    marginLeft: 4,
  },
  listingActions: {
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  actionButton: {
    padding: 6,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  emptyTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 18,
    color: theme.colors.black,
    marginTop: theme.spacing.md,
  },
  emptyText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: theme.colors.gray[500],
    textAlign: 'center',
    marginTop: theme.spacing.sm,
    maxWidth: '80%',
  },
});