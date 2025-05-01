import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '@/constants/theme';

const mockListings = [
  { id: '1', title: 'Vintage Camera', price: 150, imageUrl: 'https://via.placeholder.com/150' },
  { id: '2', title: 'Used Bicycle', price: 75, imageUrl: 'https://via.placeholder.com/150' },
  { id: '3', title: 'Gaming Chair', price: 120, imageUrl: 'https://via.placeholder.com/150' },
  // More mock listings can go here
];

export default function MyListings() {
  const [listings, setListings] = useState(mockListings); // Assume this would come from an API or context
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Simulate fetching data
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000); // Simulate loading time
  }, []);

  const handleEdit = (listingId: number) => {
    console.log('Editing listing with id:', listingId);
  };

  const handleDelete = (listingId: number) => {
    console.log('Deleting listing with id:', listingId);
    // You can call an API here to delete the listing from the backend
    setListings(listings.filter((listing) => listing.id !== listingId.toString())); // Local removal for simplicity
  };

  const renderListingItem = ({ item }) => (
    <View style={styles.listingCard}>
      <Image source={{ uri: item.imageUrl }} style={styles.listingImage} />
      <View style={styles.listingInfo}>
        <Text style={styles.listingTitle}>{item.title}</Text>
        <Text style={styles.listingPrice}>${item.price}</Text>
        <View style={styles.actions}>
          <TouchableOpacity style={styles.editButton} onPress={() => handleEdit(item.id)}>
            <Text style={styles.buttonText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.deleteButton} onPress={() => handleDelete(item.id)}>
            <Text style={styles.buttonText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>My Listings</Text>

      {loading ? (
        <ActivityIndicator size="large" color={theme.colors.primary} style={styles.loader} />
      ) : (
        <FlatList
          data={listings}
          keyExtractor={(item) => item.id}
          renderItem={renderListingItem}
          contentContainerStyle={styles.listContainer}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: theme.colors.white,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: theme.colors.primary,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
  },
  listContainer: {
    paddingBottom: 20,
  },
  listingCard: {
    flexDirection: 'row',
    marginBottom: 15,
    backgroundColor: theme.colors.white,
    borderRadius: 8,
    shadowColor: theme.colors.gray[900],
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 2,
    padding: 10,
  },
  listingImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  listingInfo: {
    flex: 1,
    marginLeft: 15,
  },
  listingTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.primary,
  },
  listingPrice: {
    fontSize: 16,
    fontWeight: '400',
    color: theme.colors.gray[600],
    marginTop: 5,
  },
  actions: {
    flexDirection: 'row',
    marginTop: 10,
  },
  editButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 5,
    paddingHorizontal: 15,
    borderRadius: 5,
    marginRight: 10,
  },
  deleteButton: {
    backgroundColor: theme.colors.danger,
    paddingVertical: 5,
    paddingHorizontal: 15,
    borderRadius: 5,
  },
  buttonText: {
    color: theme.colors.white,
    fontWeight: '500',
  },
});
