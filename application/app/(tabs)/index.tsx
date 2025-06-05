import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Animated,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
  RefreshControl,
  FlatList
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Bell, ChevronRight, MapPin, Sliders, Tag, BookOpen, Car, Dumbbell, Shirt, Smartphone, Sofa, ToyBrick, TreePine, Utensils, Wrench } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { theme } from '@/constants/theme';
import ProductCard from '@/components/ProductCard';
import CategoryItem from '@/components/CategoryItem';
import Button from '@/components/Button';
import { useApp } from '@/context/AppContext';
import api from '../api';
import { Category, Product } from '@/types';

const { width } = Dimensions.get('window');
const HEADER_HEIGHT = 100;
const HEADER_EXPANDED_HEIGHT = 100;

export default function HomeScreen() {
  const router = useRouter();
  const { isAuthenticated, user, profile, notificationCount } = useApp();
  const [products, setProducts] = useState<Product[]>([]);
  // State management with proper types
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  // Animation ref for scroll effects
  const scrollY = useRef(new Animated.Value(0)).current;

  // Update the fetchData function in your HomeScreen component
  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Récupère toutes les catégories et tous les produits (sans filtre)
      const [categoriesResponse, productsResponse] = await Promise.all([
        api.get<Category[]>('/categories/'),
        api.get<Product[]>('/products/')
      ]);

      setCategories(categoriesResponse.data);
      setProducts(productsResponse.data);

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load data';
      setError(errorMessage);
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };


  const getCategoryIcon = (categoryName: string) => {
    switch (categoryName.toLowerCase()) {
      case 'electronics':
        return Smartphone;
      case 'furniture':
        return Sofa;
      case 'clothing':
        return Shirt;
      case 'books':
        return BookOpen;
      case 'sports':
        return Dumbbell;
      case 'toys':
        return ToyBrick;
      case 'kitchen':
        return Utensils;
      case 'tools':
        return Wrench;
      case 'garden':
        return TreePine;
      case 'automotive':
        return Car;
      default:
        return Tag;
    }
  };

  // Update the fetchCategoryProducts function
  const fetchCategoryProducts = async (category_name: string) => {
    try {
      setLoading(true);
      const response = await api.get<Product[]>(`/products/?categorie=${category_name}`);
      setProducts(response.data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load category products';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Initial data load
  useEffect(() => {
    fetchData();
  }, []);



  // Handle pull-to-refresh
  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  // Handle category selection
  const handleCategoryPress = (category: Category) => {
    if (selectedCategory?.id === category.id) {
      // Deselect category and show all recent products
      setSelectedCategory(null);
      fetchData();
    } else {
      // Select category and filter products
      setSelectedCategory(category);
      fetchCategoryProducts(category.name);
    }
  };

  // Navigation handlers
  const navigateToSearch = () => router.push('/search');
  const navigateToAuth = () => router.push('/auth/login');
  const navigateToNotifications = () => router.push('/notification/notification');
  //const navigateToCategory = () => router.push('/(tabs)/categories');

  // Header animation interpolations
  const headerHeight = scrollY.interpolate({
    inputRange: [0, HEADER_EXPANDED_HEIGHT - HEADER_HEIGHT],
    outputRange: [HEADER_EXPANDED_HEIGHT, HEADER_HEIGHT],
    extrapolate: 'clamp',
  });

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, HEADER_EXPANDED_HEIGHT - HEADER_HEIGHT],
    outputRange: [1, 0.8],
    extrapolate: 'clamp',
  });

  // Loading state
  if (loading && !refreshing) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  // Error state
  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <Button
          title="Retry"
          onPress={fetchData}
          style={styles.retryButton}
        />
      </View>
    );
  }



  return (
    <View style={styles.container}>
      {/* Animated Header Background */}
      <Animated.View style={[
        styles.headerBackground,
        {
          height: headerHeight,
          opacity: headerOpacity
        }
      ]}>
        <View style={styles.headerGradient} />
      </Animated.View>

      <SafeAreaView edges={['top']} style={styles.safeArea}>
        {/* Main Scrollable Content */}
        <Animated.ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { y: scrollY } } }],
            { useNativeDriver: false }
          )}
          scrollEventThrottle={16}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[theme.colors.primary]}
              tintColor={theme.colors.primary}
            />
          }
        >
          {/* Spacer for animated header */}
          <View style={styles.spacer} />

          <View style={styles.headerCard}>
            <View>
              <Text style={styles.greetingCard}>
                
                {isAuthenticated ? `Hey ${profile?.fullname.split(' ')[0]} 👋` : 'Welcome to Ecoshare'}
              </Text>
              <View style={styles.locationContainerCard}>
                <MapPin size={16} color="white" />
                <Text style={styles.locationTextCard}>Find what you need near you</Text>
              </View>
            </View>

            {isAuthenticated ? (
              <TouchableOpacity style={styles.notificationCard} onPress={navigateToNotifications}>
                {notificationCount > 0 && (
                  <View style={styles.notificationBadgeCard}>
                    <Text style={styles.notificationTextCard}>{notificationCount}</Text>
                  </View>
                )}
                <Bell size={22} color="white" />
              </TouchableOpacity>
            ) : (
              <Button
                title="Sign In"
                variant="primary"
                size="small"
                onPress={navigateToAuth}
                style={styles.authButtonCard}
              />
            )}
          </View>

          {/* Categories Section */}
          <View style={styles.categoriesContainer}>
            <Text style={styles.sectionHeader}>Categories</Text>
            {loading && !categories.length ? (
              <ActivityIndicator color={theme.colors.primary} size="small" />
            ) : (
              <FlatList
                horizontal
                data={categories}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => {
                  // Get icon for each category
                  const CategoryIcon = getCategoryIcon(item.name);
                  return (
                    <TouchableOpacity
                      style={[
                        styles.categoryCard,
                        selectedCategory?.id === item.id && styles.categoryCardSelected,
                      ]}
                      onPress={() => handleCategoryPress(item)}
                    >
                      <View style={[
                        styles.categoryIconContainer,
                        selectedCategory?.id === item.id && styles.categoryIconContainerSelected
                      ]}>
                        <CategoryIcon
                          size={20}
                          color={selectedCategory?.id === item.id ? theme.colors.white : theme.colors.primary}
                        />
                      </View>
                      <Text style={[
                        styles.categoryText,
                        selectedCategory?.id === item.id && styles.categoryTextSelected,
                      ]}>
                        {item.name}
                      </Text>
                    </TouchableOpacity>
                  );
                }}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.categoryList}
              />
            )}
          </View>
          {/* Products Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>
                {selectedCategory ? `${selectedCategory.name} Items` : 'All Products'}
              </Text>

            </View>

            {products.filter(p => !p.sold).length > 0 ? (
              <View style={styles.gridContainer}>
                {products.filter(p => !p.sold).map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    style={[
                      styles.gridItem,
                      index % 2 === 0 ? styles.gridItemLeft : styles.gridItemRight
                    ]}
                  />
                ))}
              </View>
            ) : (
              <Text style={styles.emptyText}>
                {selectedCategory ? `No products in ${selectedCategory.name}` : 'No products available'}
              </Text>
            )}
          </View>
        </Animated.ScrollView>
      </SafeAreaView>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.light,
  },
  safeArea: {
    flex: 1,
  },
  headerBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: theme.colors.white,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    overflow: 'hidden',
    zIndex: 0,
  },
  headerGradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: theme.colors.white,
    opacity: 0.9,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  spacer: {
    height: HEADER_EXPANDED_HEIGHT - 100,
  },
  headerCard: {
    backgroundColor: theme.colors.primary,
    padding: 20,
    borderRadius: 16,
    margin: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },

  greetingCard: {
    fontSize: 20,
    fontWeight: '700',
    color: 'white',
  },

  locationContainerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },

  locationTextCard: {
    marginLeft: 6,
    fontSize: 14,
    color: 'white',
  },

  notificationCard: {
    padding: 8,
    position: 'relative',
  },

  notificationBadgeCard: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: 'red',
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
    zIndex: 1,
  },

  notificationTextCard: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  authButtonCard: {
    backgroundColor: theme.colors.primaryDark,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    alignItems: 'center',
  },


  authButton: {
    backgroundColor: theme.colors.black,
    borderWidth: 0,
  },




  categoriesContainer: {
    marginBottom: 24,
  },
  sectionHeader: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: theme.colors.black,
    marginBottom: 16,
    marginLeft: 16,
  },
  categoryList: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  categoryCard: {
    width: 100,
    height: 100,
    borderRadius: 16,
    backgroundColor: theme.colors.white,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  categoryCardSelected: {
    backgroundColor: theme.colors.primary,
    shadowColor: theme.colors.primary,
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  categoryIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.primary + '10',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryIconContainerSelected: {
    backgroundColor: theme.colors.primary + '30',
  },
  categoryText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: theme.colors.gray[800],
    textAlign: 'center',
  },
  categoryTextSelected: {
    color: theme.colors.white,
    fontFamily: 'Inter-SemiBold',
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.gray[200],
    borderRadius: theme.borderRadius.round,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    marginRight: theme.spacing.sm,
  },
  categoryBadgeSelected: {
    backgroundColor: theme.colors.primary,
  },
  categoryBadgeText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.gray[800],
    marginLeft: theme.spacing.sm,
    fontFamily: 'Inter-Medium',
  },
  categoryBadgeTextSelected: {
    color: theme.colors.white,
  },

  scrollContent: {
    paddingBottom: 48,
  },
  section: {
    marginBottom: 24,
  },

  sectionTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 18,
    color: theme.colors.gray[900],
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seeAllText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: theme.colors.primary,
    marginRight: 4,
  },

  horizontalScroll: {
    paddingHorizontal: 20,
  },
  featuredCard: {
    width: width - 100,
    marginRight: 16,
  },
  lastFeaturedCard: {
    marginRight: 20,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
  },
  gridItem: {
    width: '48%',
    marginBottom: 16,
  },
  gridItemLeft: {
    marginRight: '4%',
  },
  gridItemRight: {
    marginRight: 0,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background.light,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: theme.colors.background.light,
  },
  errorText: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: theme.colors.error,
    marginBottom: 20,
    textAlign: 'center',
  },
  retryButton: {
    width: 120,
  },
  emptyText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: theme.colors.gray[500],
    textAlign: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
});