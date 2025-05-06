import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert, Modal, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '@/context/AppContext';
import { useRouter } from 'expo-router';
import { Camera, Upload, ImagePlus, Tag, MapPin, DollarSign } from 'lucide-react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import Button from '@/components/Button';

const COLORS = {
  primary: '#6C63FF',        // Violet moderne
  secondary: '#25CED1',      // Turquoise
  accent: '#FF8576',         // Corail
  success: '#48BB78',        // Vert
  warning: '#F6AD55',        // Orange
  background: '#F5F7FA',     // Gris clair
  white: '#FFFFFF',          // Blanc
  gray: '#718096',           // Gris texte
  dark: '#2A2B47',           // Bleu nuit
};

const CATEGORIES = ['Electronics', 'Furniture', 'Clothing', 'Books', 'Vehicles'];
const CONDITIONS = ['New', 'Like New', 'Used', 'For Parts'];
const LOCATIONS = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Miami'];

export default function PostScreen() {
  const { isAuthenticated } = useApp();
  const router = useRouter();

  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState(0);

  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedCondition, setSelectedCondition] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');

  const [categoryModalVisible, setCategoryModalVisible] = useState(false);
  const [conditionModalVisible, setConditionModalVisible] = useState(false);
  const [locationModalVisible, setLocationModalVisible] = useState(false);

  const navigateToLogin = () => {
    router.push('/auth/login');
  };

  const handlePost = () => {
    if (!title || !price || !description || !selectedCategory || !selectedCondition || !selectedLocation) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires.');
      return;
    }
    Alert.alert('Succès', 'Votre annonce a été publiée avec succès !');
  };

  if (!isAuthenticated) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Post an Item</Text>
        </View>
        <Animated.View entering={FadeIn.duration(400)} style={styles.authContainer}>
          <Upload size={64} color={COLORS.primary} />
          <Text style={styles.authTitle}>Ready to sell?</Text>
          <Text style={styles.authText}>
            Log in to post your items and connect with local buyers.
          </Text>
          <Button title="Log in" onPress={navigateToLogin} size="large" style={styles.authButton} />
        </Animated.View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Create a New Listing</Text>
      </View>
      <ScrollView
        style={styles.form}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.formContent}
      >
        {/* Photos Section */}
        <Text style={styles.sectionTitle}>Photos</Text>
        <Text style={styles.sectionDescription}>
          Add up to 5 photos of your item ({photos}/5)
        </Text>
        <View style={styles.photoGrid}>
          <TouchableOpacity
            style={styles.photoUpload}
            onPress={() => setPhotos((prev) => (prev < 5 ? prev + 1 : prev))}
          >
            <Camera size={24} color={COLORS.success} />
            <Text style={styles.photoText}>Take photo</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.photoUpload}
            onPress={() => setPhotos((prev) => (prev < 5 ? prev + 1 : prev))}
          >
            <ImagePlus size={24} color={COLORS.success} />
            <Text style={styles.photoText}>Upload photo</Text>
          </TouchableOpacity>
          {[...Array(5 - photos)].map((_, index) => (
            <View key={index} style={[styles.photoUpload, styles.photoUploadEmpty]} />
          ))}
        </View>

        {/* Title Section */}
        <Text style={styles.sectionTitle}>Title</Text>
        <TextInput
          style={styles.textInput}
          placeholder="Enter a descriptive title"
          placeholderTextColor={COLORS.gray}
          value={title}
          onChangeText={setTitle}
        />

        {/* Price Section */}
        <Text style={styles.sectionTitle}>Price</Text>
        <View style={styles.priceInput}>
          <DollarSign size={20} color={COLORS.primary} />
          <TextInput
            style={styles.priceTextInput}
            placeholder="0"
            keyboardType="numeric"
            placeholderTextColor={COLORS.gray}
            value={price}
            onChangeText={setPrice}
          />
        </View>

        {/* Category Section */}
        <Text style={styles.sectionTitle}>Category</Text>
        <TouchableOpacity
          style={styles.selector}
          onPress={() => setCategoryModalVisible(true)}
        >
          <Tag size={20} color={COLORS.primary} />
          <Text style={styles.selectorText}>
            {selectedCategory || 'Select a category'}
          </Text>
        </TouchableOpacity>

        {/* Condition Section */}
        <Text style={styles.sectionTitle}>Condition</Text>
        <TouchableOpacity
          style={styles.selector}
          onPress={() => setConditionModalVisible(true)}
        >
          <Text style={styles.selectorText}>
            {selectedCondition || 'Select condition'}
          </Text>
        </TouchableOpacity>

        {/* Location Section */}
        <Text style={styles.sectionTitle}>Location</Text>
        <TouchableOpacity
          style={styles.selector}
          onPress={() => setLocationModalVisible(true)}
        >
          <MapPin size={20} color={COLORS.success} />
          <Text style={styles.selectorText}>
            {selectedLocation || 'Select your location'}
          </Text>
        </TouchableOpacity>

        {/* Description Section */}
        <Text style={styles.sectionTitle}>Description</Text>
        <TextInput
          style={[styles.textInput, styles.textArea]}
          placeholder="Describe your item in detail..."
          multiline={true}
          numberOfLines={6}
          placeholderTextColor={COLORS.gray}
          textAlignVertical="top"
          value={description}
          onChangeText={setDescription}
        />
      </ScrollView>

      {/* Floating Submit Button */}
      <TouchableOpacity style={styles.floatingButton} onPress={handlePost}>
        <Text style={styles.floatingButtonText}>Post</Text>
      </TouchableOpacity>

      {/* Category Modal */}
      <Modal visible={categoryModalVisible} transparent={true} animationType="slide">
        <View style={styles.modalContainer}>
          <FlatList
            data={CATEGORIES}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.modalItem}
                onPress={() => {
                  setSelectedCategory(item);
                  setCategoryModalVisible(false);
                }}
              >
                <Text style={styles.modalText}>{item}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </Modal>

      {/* Condition Modal */}
      <Modal visible={conditionModalVisible} transparent={true} animationType="slide">
        <View style={styles.modalContainer}>
          <FlatList
            data={CONDITIONS}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.modalItem}
                onPress={() => {
                  setSelectedCondition(item);
                  setConditionModalVisible(false);
                }}
              >
                <Text style={styles.modalText}>{item}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </Modal>

      {/* Location Modal */}
      <Modal visible={locationModalVisible} transparent={true} animationType="slide">
        <View style={styles.modalContainer}>
          <FlatList
            data={LOCATIONS}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.modalItem}
                onPress={() => {
                  setSelectedLocation(item);
                  setLocationModalVisible(false);
                }}
              >
                <Text style={styles.modalText}>{item}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray,
  },
  authContainer: {
    backgroundColor: '#f9f9f9',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  authTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#333',
    marginTop: 20,
  },
  authText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginVertical: 15,
    lineHeight: 22,
  },
  authButton: {
    marginTop: 10,
    width: '100%',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.dark,
  },
  form: {
    flex: 1,
  },
  formContent: {
    padding: 16,
    paddingBottom: 32,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 14,
    color: COLORS.gray,
    marginBottom: 16,
  },
  photoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  photoUpload: {
    width: '48%',
    height: 120,
    backgroundColor: COLORS.white,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.gray,
    borderStyle: 'dashed',
  },
  photoUploadEmpty: {
    borderStyle: 'dotted',
    borderColor: COLORS.gray,
  },
  photoText: {
    fontSize: 14,
    color: COLORS.gray,
    marginTop: 8,
  },
  textInput: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.gray,
    padding: 12,
    fontSize: 16,
    color: COLORS.dark,
    marginBottom: 24,
  },
  priceInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.gray,
    marginBottom: 24,
    paddingHorizontal: 12,
  },
  priceTextInput: {
    flex: 1,
    padding: 12,
    fontSize: 16,
    color: COLORS.dark,
  },
  selector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.gray,
    padding: 12,
    marginBottom: 24,
  },
  selectorText: {
    fontSize: 16,
    color: COLORS.gray,
    marginLeft: 8,
  },
  textArea: {
    minHeight: 120,
    textAlignVertical: 'top',
  },
  floatingButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: COLORS.primary,
    borderRadius: 28,
    width: 56,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },
  floatingButtonText: {
    color: COLORS.white,
    fontWeight: '600',
    fontSize: 16,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalItem: {
    backgroundColor: COLORS.white,
    padding: 16,
    marginVertical: 8,
    borderRadius: 8,
    width: '80%',
    alignItems: 'center',
  },
  modalText: {
    fontSize: 16,
    color: COLORS.dark,
  },
});