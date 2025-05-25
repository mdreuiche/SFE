import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
  Easing,
  ScrollView,
} from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Heart, Star, MapPin, Clock, Layers } from 'lucide-react-native';
import { theme } from '@/constants/theme';
import { formatCurrency, formatDate } from '@/utils/formatters';
import { Product, Category } from '@/types';
import { useApp } from '@/context/AppContext';
import { BlurView } from 'expo-blur';
import api from '../app/api';
import { IP } from '../app/api';

const screenWidth = Dimensions.get('window').width;
const horizontalMargin = 16;
const cardWidth = screenWidth - horizontalMargin * 2;

const categoryColor: Record<string, string> = {
  autre: '#E8F5E9',
};

const categoryIcon: Record<string, JSX.Element> = {
  autre: <Layers size={14} color={theme.colors.gray[500]} />,
};

export interface ProductCardProps {
  product: Product;
  featured?: boolean;
  style?: any;
}

export default function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();
  const { toggleFavorite, favoriteProducts } = useApp();
  const isFavorite = favoriteProducts.includes(product.id.toString());
  
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [categories, setCategories] = useState<Category[]>([]);
  const scrollX = useRef(new Animated.Value(0)).current;

  // Fetch categories on component mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await api.get('/categories/');
        setCategories(response.data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  }, []);

  // Get category name from ID
  const getCategoryName = (categoryId: string) => {
    const category = categories.find(cat => cat.id === Number(categoryId));
    return category ? category.name : 'Autre';
  };

  const handlePress = () => {
    router.push({
      pathname: '/product/[id]',
      params: { id: product.id.toString() },
    });
  };
  
  const handleFavoritePress = async () => {
    await toggleFavorite(product.id.toString());
  };

  // Animation refs
  const badgeScale = useRef(new Animated.Value(0)).current;
  const popularity = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;
  const scale = useRef(new Animated.Value(1)).current;
  const heartScale = useRef(new Animated.Value(1)).current;

  const backgroundColor = categoryColor[product.category] || categoryColor.autre;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.spring(translateY, {
        toValue: 0,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  useEffect(() => {
    Animated.timing(popularity, {
      toValue: Math.min(product.views ?? 0, 100),
      duration: 1000,
      easing: Easing.out(Easing.exp),
      useNativeDriver: false,
    }).start();
  }, [product]);

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.97,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const handleHeartPress = () => {
    Animated.sequence([
      Animated.spring(heartScale, {
        toValue: 1.3,
        useNativeDriver: true,
      }),
      Animated.spring(heartScale, {
        toValue: 1,
        useNativeDriver: true,
      }),
    ]).start();
    handleFavoritePress();
  };

  const renderPagination = () => {
    if (!product.images || product.images.length <= 1) return null;
    
    return (
      <View style={styles.pagination}>
        {product.images.map((_, i) => {
          const opacity = scrollX.interpolate({
            inputRange: [
              (i - 1) * cardWidth,
              i * cardWidth,
              (i + 1) * cardWidth,
            ],
            outputRange: [0.3, 1, 0.3],
            extrapolate: 'clamp',
          });
          
          return (
            <Animated.View
              key={i}
              style={[
                styles.paginationDot,
                { opacity },
                activeImageIndex === i && styles.paginationDotActive,
              ]}
            />
          );
        })}
      </View>
    );
  };

  return (
    <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY }] }}>
      <Animated.View style={{ transform: [{ scale }] }}>
        <TouchableOpacity
          style={[styles.card, { backgroundColor }]}
          onPress={handlePress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          activeOpacity={0.9}
        >
          <ScrollView 
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            style={styles.imageList}
            onScroll={Animated.event(
              [{ nativeEvent: { contentOffset: { x: scrollX } }}],
              { useNativeDriver: false },
            )}
            scrollEventThrottle={16}
            onMomentumScrollEnd={(e) => {
              const newIndex = Math.round(
                e.nativeEvent.contentOffset.x / cardWidth
              );
              setActiveImageIndex(newIndex);
            }}
          >
            {product.images && product.images.length > 0 ? (
              product.images.map((imgObj, index) => (
                <Image
                  key={index}
                  source={{ uri: `${IP}${imgObj.image}` }}
                  style={styles.imageItem}
                  contentFit="cover"
                  transition={300}
                />
              ))
            ) : (
              <Image
                source={{
                  uri: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
                }}
                style={styles.imageItem}
                contentFit="cover"
                transition={300}
              />
            )}
          </ScrollView>

          {renderPagination()}

          <BlurView intensity={20} tint="light" style={styles.overlay}>
            <View style={styles.header}>
              <View style={styles.categoryTag}>
                {categoryIcon[product.category] || categoryIcon.autre}
                <Text style={styles.categoryText}>{getCategoryName(product.category)}</Text>
              </View>
              <Text style={styles.price}>{formatCurrency(product.price)}</Text>
            </View>
            
            <Text style={styles.title} numberOfLines={2}>
              {product.title}
            </Text>
            
            <View style={styles.footer}>
              <View style={styles.footerItem}>
                <MapPin size={14} color={theme.colors.gray[600]} />
                <Text style={styles.footerText}>{product.location}</Text>
              </View>
              <View style={styles.footerItem}>
                <Clock size={14} color={theme.colors.gray[600]} />
                <Text style={styles.footerText}>{formatDate(product.posted_date)}</Text>
              </View>
            </View>
          </BlurView>

          <View style={styles.popularityBarContainer}>
            <Animated.View
              style={[
                styles.popularityBar,
                {
                  width: popularity.interpolate({
                    inputRange: [0, 100],
                    outputRange: ['0%', '100%'],
                  }),
                },
              ]}
            />
          </View>

          <Animated.View style={[styles.heartContainer, { transform: [{ scale: heartScale }] }]}>
            <TouchableOpacity onPress={handleHeartPress} style={styles.heart}>
              <Heart
                size={20}
                color={isFavorite ? theme.colors.error : theme.colors.white}
                fill={isFavorite ? theme.colors.error : 'none'}
              />
            </TouchableOpacity>
          </Animated.View>
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: cardWidth,
    height: 260,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: theme.spacing.lg,
    position: 'relative',
    ...theme.shadow.medium,
    elevation: 5,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  imageList: {
    height: 180,
    borderRadius: 20,
  },
  imageItem: {
    width: cardWidth,
    height: 180,
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: theme.spacing.md,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.85)',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  categoryTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  categoryText: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    marginLeft: 4,
    color: theme.colors.gray[800],
  },
  title: {
    fontFamily: 'Inter-SemiBold',
    fontSize: theme.fontSize.md,
    color: theme.colors.black,
    marginVertical: 4,
    lineHeight: 20,
  },
  price: {
    fontFamily: 'Inter-Bold',
    fontSize: theme.fontSize.lg,
    color: theme.colors.primary,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerText: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.gray[700],
    marginLeft: 4,
  },
  heartContainer: {
    position: 'absolute',
    top: 12,
    right: 12,
  },
  heart: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    padding: 8,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
 
  pagination: {
    position: 'absolute',
    bottom: 100,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.5)',
    margin: 4,
  },
  paginationDotActive: {
    backgroundColor: theme.colors.white,
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  popularityBarContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: 3,
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  popularityBar: {
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderTopRightRadius: 2,
    borderBottomRightRadius: 2,
  },
});