import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  FlatList, 
  TouchableOpacity, 
  Image 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search as SearchIcon, X, Tag, MapPin, Gift } from 'lucide-react-native';
import { mockProducts, mockCategories } from '@/data/mockData';
import { Product, Category } from '@/types';

// Palette de couleurs modernes
const COLORS = {
  primary: '#FF6F61',        // Light Blue (Main Accent)
  secondary: '#83C5BE',      // Soft Teal
  accent: '#FFBE0B',         // Warm Yellow
  dark: '#1E3A8A',           // Deep Blue for contrast
  light: '#FFFFFF',          // White
  lightGray: '#F1F5F9',      // Very Light Gray
  midGray: '#CBD5E1',        // Mid Gray
  textDark: '#1F2937',       // Dark Text
  textLight: '#64748B',      // Light Gray Text
};


export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [isSearchActive, setIsSearchActive] = useState(false);

  // Filtrer les produits en fonction de la recherche et de la catégorie
  useEffect(() => {
    const filtered = mockProducts.filter(product => {
      const matchesQuery = searchQuery
        ? product.title.toLowerCase().includes(searchQuery.toLowerCase())
        : true;
      const matchesCategory = selectedCategory
        ? product.category === selectedCategory.name
        : true;
      return matchesQuery && matchesCategory;
    });
    setSearchResults(filtered);
  }, [searchQuery, selectedCategory]);

  const clearSearch = () => {
    setSearchQuery('');
    setIsSearchActive(false);
  };

  const handleCategoryPress = (category: Category) => {
    setSelectedCategory(prev => (prev?.id === category.id ? null : category));
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Barre de recherche */}
      <View style={styles.searchBar}>
        <SearchIcon size={20} color={COLORS.primary} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher des objets..."
          placeholderTextColor={COLORS.textLight}
          value={searchQuery}
          onChangeText={(text) => {
            setSearchQuery(text);
            setIsSearchActive(!!text);
          }}
          onFocus={() => setIsSearchActive(true)}
        />
        {isSearchActive && (
          <TouchableOpacity onPress={clearSearch} style={styles.clearButton}>
            <X size={20} color={COLORS.textLight} />
          </TouchableOpacity>
        )}
      </View>

      {/* Catégories */}
      <View style={styles.categoryContainer}>
        <Text style={styles.categoryTitle}>Catégories</Text>
        <FlatList
          horizontal
          data={mockCategories}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.categoryBadge,
                selectedCategory?.id === item.id && styles.categoryBadgeSelected,
              ]}
              onPress={() => handleCategoryPress(item)}
            >
              <Tag size={16} color={selectedCategory?.id === item.id ? COLORS.light : COLORS.primary} />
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
      </View>

      {/* Résultats de recherche */}
      <View style={styles.resultsContainer}>
        {searchResults.length > 0 ? (
          <FlatList
            data={searchResults}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <Image source={{ uri: item.images[0] }} style={styles.cardImage} />
                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <View style={styles.cardDetails}>
                    <MapPin size={14} color={COLORS.textLight} />
                    <Text style={styles.cardLocation}>{item.location}</Text>
                  </View>
                  <View style={styles.cardBadge}>
                    <Gift size={14} color={COLORS.light} />
                    <Text style={styles.cardBadgeText}>
                      {item.isFree ? 'Gratuit' : 'Échange'}
                    </Text>
                  </View>
                </View>
              </View>
            )}
          />
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>Aucun résultat trouvé</Text>
            <Text style={styles.emptyText}>
              Essayez d'ajuster votre recherche ou vos filtres pour trouver ce que vous cherchez.
            </Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.lightGray,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.light,
    borderRadius: 8,
    paddingHorizontal: 12,
    margin: 16,
    shadowColor: COLORS.dark,
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 40,
    fontSize: 16,
    color: COLORS.textDark,
  },
  clearButton: {
    padding: 4,
  },
  categoryContainer: {
    marginBottom: 16,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginHorizontal: 16,
    marginBottom: 8,
  },
  categoryList: {
    paddingHorizontal: 16,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.midGray,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
  },
  categoryBadgeSelected: {
    backgroundColor: COLORS.primary,
  },
  categoryBadgeText: {
    fontSize: 14,
    color: COLORS.textDark,
    marginLeft: 6,
  },
  categoryBadgeTextSelected: {
    color: COLORS.light,
  },
  resultsContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  card: {
    backgroundColor: COLORS.light,
    borderRadius: 8,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: COLORS.dark,
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cardImage: {
    width: '100%',
    height: 150,
  },
  cardContent: {
    padding: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 4,
  },
  cardDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardLocation: {
    fontSize: 14,
    color: COLORS.textLight,
    marginLeft: 4,
  },
  cardBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.accent,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  cardBadgeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.light,
    marginLeft: 4,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.textLight,
    textAlign: 'center',
  },
});