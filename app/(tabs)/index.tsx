import React, { useState, useRef, useMemo } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  ScrollView, 
  TouchableOpacity, 
  Animated,
  Platform,
  StatusBar
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Search, 
  Bell, 
  Filter, 
  Heart, 
  ShoppingBag, 
  Smartphone, 
  Sofa, 
  Camera, 
  Book, 
  Car, 
  Coffee, 
  Gift,
  ChevronRight
} from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import ProductCard from '@/components/ProductCard';
import { mockProducts, mockCategories } from '@/data/mockData';
import { Category } from '@/types';
import { useApp } from '@/context/AppContext';

// Constants
const HEADER_MAX_HEIGHT = 160;
const HEADER_MIN_HEIGHT = 80;
const HEADER_SCROLL_DISTANCE = HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT;

// Color palette with semantic names
const COLORS = {
  primary: '#7156DD',
  primaryLight: '#9F8BE8',
  secondary: '#25CED1',
  accent: '#FF8576',
  dark: '#2A2B47',
  light: '#FFFFFF',
  lightGray: '#F5F7FA',
  midGray: '#E2E8F0',
  textDark: '#1A202C',
  textMid: '#4A5568',
  textLight: '#718096',
  success: '#48BB78',
  warning: '#F6AD55',
  error: '#E53E3E',
  gradientStart: '#7156DD',
  gradientEnd: '#25CED1',
  promotionStart: '#FF8576',
  promotionEnd: '#FF5E57',
  overlay: 'rgba(0,0,0,0.3)',
  whiteTransparent: 'rgba(255,255,255,0.2)',
};

// Category icons mapping
const CATEGORY_ICONS = {
  'Vêtements': ShoppingBag,
  'Électronique': Smartphone,
  'Meubles': Sofa,
  'Photographie': Camera,
  'Livres': Book,
  'Voitures': Car,
  'Cuisine': Coffee,
  'Cadeaux': Gift,
};

// Gradient colors for categories
const CATEGORY_COLORS = [
  ['#7156DD', '#9F8BE8'],
  ['#25CED1', '#50E3C2'],
  ['#FF8576', '#FFA69E'],
  ['#FF9F43', '#FFB88C'],
  ['#54A0FF', '#81ECEC'],
  ['#FF6B6B', '#FF9FF3'],
  ['#1DD1A1', '#00D2D3'],
  ['#5F27CD', '#6C5CE7'],
];

export default function HomeScreen() {
  const router = useRouter();
  const { isAuthenticated, user } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const scrollY = useRef(new Animated.Value(0)).current;

  // Header animations
  const headerHeight = scrollY.interpolate({
    inputRange: [0, HEADER_SCROLL_DISTANCE],
    outputRange: [HEADER_MAX_HEIGHT, HEADER_MIN_HEIGHT],
    extrapolate: 'clamp',
  });

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, HEADER_SCROLL_DISTANCE / 2, HEADER_SCROLL_DISTANCE],
    outputRange: [1, 0.8, 0.6],
    extrapolate: 'clamp',
  });

  const greetingOpacity = scrollY.interpolate({
    inputRange: [0, HEADER_SCROLL_DISTANCE / 2],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  // Memoized product lists for better performance
  const featuredProducts = useMemo(() => mockProducts.slice(0, 5), []);
  const recentProducts = useMemo(() => {
    return mockProducts.filter(product => {
      if (selectedCategory) {
        return product.category === selectedCategory.name;
      }
      return true;
    }).slice(0, 6);
  }, [selectedCategory]);

  const handleCategoryPress = (category: Category) => {
    setSelectedCategory(prev => 
      prev?.id === category.id ? null : category
    );
  };

  const navigateToSearch = () => router.push('/search');
  const navigateToAuth = () => router.push('/auth/login');
  const navigateToCategory = (category: string) => router.push(`/category/${category.toLowerCase()}`);
  const navigateToPromotion = () => router.push('/promotions');

  const renderCategoryItem = ({ item, index }: { item: Category, index: number }) => {
    const isSelected = selectedCategory?.id === item.id;
    const IconComponent = CATEGORY_ICONS[item.name] || Heart;
    const colorPair = CATEGORY_COLORS[index % CATEGORY_COLORS.length];
    
    return (
      <TouchableOpacity 
        onPress={() => handleCategoryPress(item)}
        activeOpacity={0.8}
        style={styles.categoryTouchable}
      >
        <LinearGradient
          colors={colorPair}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[
            styles.categoryGradient,
            isSelected && styles.categoryGradientSelected
          ]}
        >
          <IconComponent size={22} color={COLORS.light} />
        </LinearGradient>
        <Text style={[
          styles.categoryText,
          isSelected && styles.categoryTextSelected
        ]}>
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderProductItem = ({ item }: { item: typeof mockProducts[0] }) => (
    <ProductCard product={item} />
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" />
      
      {/* Animated Header */}
      <Animated.View style={[styles.header, { height: headerHeight, opacity: headerOpacity }]}>
        <LinearGradient
          colors={[COLORS.gradientStart, COLORS.gradientEnd]}
          style={StyleSheet.absoluteFill}
        />
        
        <View style={styles.headerContent}>
          <Animated.View style={{ opacity: greetingOpacity }}>
            <Text style={styles.greeting}>
              {user ? `Bonjour, ${user.name.split(' ')[0]} 👋` : 'Bonjour 👋'}
            </Text>
            <Text style={styles.subtitle}>Trouvez des articles de seconde main près de chez vous</Text>
          </Animated.View>
          
          {isAuthenticated ? (
            <TouchableOpacity style={styles.iconContainer}>
              <Bell size={22} color={COLORS.light} />
              <View style={styles.notificationBadge} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity 
              style={styles.loginButton}
              onPress={navigateToAuth}
            >
              <Text style={styles.loginText}>Connexion</Text>
            </TouchableOpacity>
          )}
        </View>
      </Animated.View>
      
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TouchableOpacity 
          style={styles.searchButton}
          onPress={navigateToSearch}
          activeOpacity={0.7}
        >
          <Search size={18} color={COLORS.textLight} />
          <Text style={styles.searchButtonText}>Rechercher produits, marques...</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.filterButton}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={[COLORS.secondary, COLORS.primary]}
            style={StyleSheet.absoluteFill}
          />
          <Filter size={18} color={COLORS.light} />
        </TouchableOpacity>
      </View>
      
      <Animated.ScrollView
        contentContainerStyle={styles.scrollContent}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[2]} // Makes categories sticky
      >
        {/* Spacer for the animated header */}
        <View style={{ height: HEADER_MAX_HEIGHT - 50 }} />
        
        {/* Categories Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Catégories</Text>
            <TouchableOpacity 
              style={styles.viewAllButton}
              onPress={() => router.push('/categories')}
            >
              <Text style={styles.viewAllText}>Tout voir</Text>
              <ChevronRight size={16} color={COLORS.primary} />
            </TouchableOpacity>
          </View>
          
          <FlatList
            data={mockCategories.slice(0, 8)}
            renderItem={renderCategoryItem}
            keyExtractor={item => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContainer}
          />
        </View>
        
        {/* Promotion Banner */}
        <TouchableOpacity 
          activeOpacity={0.9}
          style={styles.promotionBanner}
          onPress={navigateToPromotion}
        >
          <LinearGradient
            colors={[COLORS.promotionStart, COLORS.promotionEnd]}
            style={styles.promotionGradient}
          >
            <View style={styles.promotionContent}>
              <View>
                <Text style={styles.promotionTitle}>Offres du printemps</Text>
                <Text style={styles.promotionSubtitle}>Jusqu'à -50% sur une sélection d'articles</Text>
              </View>
              <View style={styles.promotionButton}>
                <Text style={styles.promotionButtonText}>Voir</Text>
              </View>
            </View>
          </LinearGradient>
        </TouchableOpacity>
        
        {/* Featured Products */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Articles en vedette</Text>
            <TouchableOpacity 
              style={styles.viewAllButton}
              onPress={() => router.push('/featured')}
            >
              <Text style={styles.viewAllText}>Tout voir</Text>
              <ChevronRight size={16} color={COLORS.primary} />
            </TouchableOpacity>
          </View>
          
          <FlatList
            data={featuredProducts}
            renderItem={({ item }) => (
              <ProductCard 
                product={item} 
                horizontal 
                style={styles.featuredProductCard}
              />
            )}
            keyExtractor={item => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.featuredContainer}
          />
        </View>
        
        {/* Recent Products */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              {selectedCategory ? selectedCategory.name : 'Récemment ajoutés'}
            </Text>
            <TouchableOpacity 
              style={styles.viewAllButton}
              onPress={() => router.push(selectedCategory ? 
                `/category/${selectedCategory.name.toLowerCase()}` : '/recent')}
            >
              <Text style={styles.viewAllText}>Tout voir</Text>
              <ChevronRight size={16} color={COLORS.primary} />
            </TouchableOpacity>
          </View>
          
          <FlatList
            data={recentProducts}
            renderItem={renderProductItem}
            keyExtractor={item => item.id}
            numColumns={2}
            columnWrapperStyle={styles.productRow}
            scrollEnabled={false}
            contentContainerStyle={styles.productsGrid}
          />
        </View>
      </Animated.ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.light,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    overflow: 'hidden',
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: Platform.select({ ios: 16, android: 24 }),
    paddingBottom: 24,
  },
  greeting: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 24,
    color: COLORS.light,
    lineHeight: 32,
  },
  subtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: COLORS.lightGray,
    marginTop: 4,
    opacity: 0.9,
    maxWidth: '80%',
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.whiteTransparent,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.accent,
  },
  loginButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: COLORS.whiteTransparent,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  loginText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: COLORS.light,
  },
  searchContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: -24,
    marginBottom: 16,
    zIndex: 20,
  },
  searchButton: {
    flex: 1,
    backgroundColor: COLORS.light,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  searchButtonText: {
    color: COLORS.textLight,
    fontFamily: 'Inter-Regular',
    marginLeft: 8,
    fontSize: 14,
  },
  filterButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  scrollContent: {
    paddingBottom: 24,
  },
  section: {
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 18,
    color: COLORS.textDark,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewAllText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: COLORS.primary,
    marginRight: 4,
  },
  categoriesContainer: {
    paddingRight: 16,
  },
  categoryTouchable: {
    alignItems: 'center',
    marginRight: 16,
    width: 72,
  },
  categoryGradient: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  categoryGradientSelected: {
    transform: [{ scale: 1.1 }],
  },
  categoryText: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: COLORS.textMid,
    textAlign: 'center',
  },
  categoryTextSelected: {
    color: COLORS.primary,
    fontFamily: 'Inter-SemiBold',
  },
  promotionBanner: {
    borderRadius: 12,
    overflow: 'hidden',
    marginHorizontal: 16,
    marginBottom: 24,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  promotionGradient: {
    padding: 20,
  },
  promotionContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  promotionTitle: {
    fontFamily: 'Poppins-Bold',
    fontSize: 18,
    color: COLORS.light,
    marginBottom: 4,
  },
  promotionSubtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  promotionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: COLORS.whiteTransparent,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  promotionButtonText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: COLORS.light,
  },
  featuredContainer: {
    paddingRight: 16,
  },
  featuredProductCard: {
    width: 200,
    marginRight: 16,
  },
  productRow: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  productsGrid: {
    paddingBottom: 8,
  },
});