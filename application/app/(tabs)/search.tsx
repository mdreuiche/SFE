import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  FlatList, 
  TouchableOpacity, 
  Image,
  ActivityIndicator,
  Dimensions,
  Animated
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search as SearchIcon, X, Tag, MapPin, Gift, ChevronRight } from 'lucide-react-native';
import { Product, Category } from '@/types';
import { theme } from '@/constants/theme';
import api from '../api';
import {IP} from '../api';
import { useDebounce } from '../../hooks/useDebounce'; 
import { KeyboardAvoidingView, Platform } from 'react-native';
import ProductCard from '@/components/ProductCard';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.9;
const CARD_MARGIN = width * 0.05;

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedCity, setSelectedCity] = useState<string>('');
  const scrollX = new Animated.Value(0);
  
  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const response = await api.get<Category[]>('/categories/');
        setCategories(response.data);
      } catch (err) {
        setError('Failed to load categories');
        console.error('Error fetching categories:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const params = new URLSearchParams();
        if (debouncedSearchQuery) params.append('query', debouncedSearchQuery);
        if (selectedCategory) params.append('categorie', selectedCategory.name);
        if (selectedCity) params.append('ville', selectedCity);

        const response = await api.get<Product[]>(`/products/?${params.toString()}`);
        setSearchResults(response.data);
      } catch (err) {
        setError('Failed to load products');
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [debouncedSearchQuery, selectedCategory, selectedCity]);

  const clearSearch = () => {
    setSearchQuery('');
    setIsSearchActive(false);
  };

  const handleCategoryPress = (category: Category) => {
    setSelectedCategory(prev => (prev?.id === category.id ? null : category));
  };

  if (loading && !searchResults.length && !categories.length) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity 
          style={styles.retryButton}
          onPress={() => {
            setSearchQuery('');
            setSelectedCategory(null);
            setError(null);
          }}
        >
          <Text style={styles.retryButtonText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={styles.container}>
        {/* Search Bar */}
        <View style={styles.searchBar}>
          <SearchIcon size={20} color={theme.colors.primary} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for items..."
            placeholderTextColor={theme.colors.gray[500]}
            value={searchQuery}
            onChangeText={(text) => {
              setSearchQuery(text);
              setIsSearchActive(!!text);
            }}
            onFocus={() => setIsSearchActive(true)}
          />
          {isSearchActive && (
            <TouchableOpacity onPress={clearSearch} style={styles.clearButton}>
              <X size={20} color={theme.colors.gray[500]} />
            </TouchableOpacity>
          )}
        </View>

        {/* Categories */}
        <View style={styles.categoryContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Categories</Text>
            <TouchableOpacity style={styles.seeAllButton}>
              <Text style={styles.seeAllText}>See all</Text>
              <ChevronRight size={16} color={theme.colors.primary} />
            </TouchableOpacity>
          </View>
          {loading && !categories.length ? (
            <ActivityIndicator color={theme.colors.primary} />
          ) : (
            <FlatList
              horizontal
              data={categories}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.categoryBadge,
                    selectedCategory?.id === item.id && styles.categoryBadgeSelected,
                  ]}
                  onPress={() => handleCategoryPress(item)}
                >
                  <Tag size={16} color={selectedCategory?.id === item.id ? theme.colors.white : theme.colors.primary} />
                  <Text
                    style={[
                      styles.categoryBadgeText,
                      selectedCategory?.id === item.id && styles.categoryBadgeTextSelected,
                    ]}
                  >
                    {item.name}
                  </Text>
                </TouchableOpacity>
              )}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoryList}
            />
          )}
        </View>

        {/* City Filter */}
        <View style={styles.cityFilterContainer}>
          <MapPin size={18} color={theme.colors.primary} style={{ marginRight: 6 }} />
          <TextInput
            style={styles.cityInput}
            placeholder="Filter by city..."
            placeholderTextColor={theme.colors.gray[500]}
            value={selectedCity}
            onChangeText={setSelectedCity}
          />
          {selectedCity.length > 0 && (
            <TouchableOpacity onPress={() => setSelectedCity('')} style={styles.clearButton}>
              <X size={18} color={theme.colors.gray[500]} />
            </TouchableOpacity>
          )}
        </View>

        {/* Search Results */}
        <View style={styles.resultsContainer}>
          {loading && searchResults.length === 0 ? (
            <ActivityIndicator size="large" color={theme.colors.primary} />
          ) : searchResults.length > 0 ? (
            <View style={styles.carouselContainer}>
              <Text style={styles.resultsTitle}>Products</Text>
              <FlatList
                data={searchResults.filter(p => !p.sold)}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                  <View style={styles.cardWrapper}>
                    <ProductCard
                      product={item}
                      style={styles.productCard}
                    />
                  </View>
                )}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.carouselContent}
                ListEmptyComponent={
                  <View style={styles.emptyState}>
                    <Text style={styles.emptyTitle}>No products found</Text>
                    <Text style={styles.emptyText}>
                      Try adjusting your search or filters
                    </Text>
                  </View>
                }
              />
            </View>
          ) : (
            <View style={styles.emptyState}>
              <Gift size={48} color={theme.colors.gray[400]} style={styles.emptyIcon} />
              <Text style={styles.emptyTitle}>No results found</Text>
              <Text style={styles.emptyText}>
                Try adjusting your search or filters to find what you're looking for.
              </Text>
            </View>
          )}
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.gray[100],
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    margin: 16,
    height: 50,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    fontSize: 16,
    color: theme.colors.gray[900],
    fontFamily: 'Inter-Regular',
  },
  clearButton: {
    padding: 4,
  },
  categoryContainer: {
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.primary,
    fontFamily: 'Inter-SemiBold',
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.primary,
    marginBottom: 16,
    fontFamily: 'Inter-SemiBold',
    paddingHorizontal: 16,
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seeAllText: {
    fontSize: 14,
    color: theme.colors.primary,
    marginRight: 4,
    fontFamily: 'Inter-Medium',
  },
  categoryList: {
    paddingHorizontal: 16,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.gray[200],
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderWidth: 1,
    borderColor: theme.colors.gray[300],
  },
  categoryBadgeSelected: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  categoryBadgeText: {
    fontSize: 14,
    color: theme.colors.gray[800],
    marginLeft: 8,
    fontFamily: 'Inter-Medium',
  },
  categoryBadgeTextSelected: {
    color: theme.colors.white,
  },
  cityFilterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    height: 50,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cityInput: {
    flex: 1,
    height: '100%',
    fontSize: 16,
    color: theme.colors.gray[900],
    fontFamily: 'Inter-Regular',
  },
  resultsContainer: {
    flex: 1,
  },
  carouselContainer: {
    flex: 1,
  },
  carouselContent: {
    paddingBottom: 20,
  },
  cardWrapper: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 16,
  },
  productCard: {
    width: CARD_WIDTH,
    marginHorizontal: CARD_MARGIN,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyIcon: {
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.primary,
    marginBottom: 8,
    fontFamily: 'Inter-SemiBold',
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: theme.colors.gray[600],
    textAlign: 'center',
    fontFamily: 'Inter-Regular',
    lineHeight: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: theme.colors.error,
    marginBottom: 20,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
  },
  retryButtonText: {
    color: theme.colors.white,
    fontWeight: 'bold',
  },
});