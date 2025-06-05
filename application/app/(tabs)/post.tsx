import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert, Modal, FlatList, Image, ActivityIndicator, Keyboard } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '@/context/AppContext';
import { useRouter } from 'expo-router';
import { Camera, Upload, ImagePlus, Tag, MapPin, DollarSign, ChevronDown, X, Activity, ChevronRight, Edit3, Layers, FileText, Navigation, Check, Search, Shield } from 'lucide-react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import Button from '@/components/Button';
import * as ImagePicker from 'expo-image-picker';
import axios from 'axios';
import { FontAwesome5 } from '@expo/vector-icons';
import api from '../api';
import Toast from 'react-native-toast-message';
// Update these with your actual backend base URL
const BASE_URL = 'http://192.168.1.10:8000/app';
const API_ENDPOINTS = {
  createProduct: `${BASE_URL}/user-products/`,
  uploadImage: `${BASE_URL}/user-products-image/`, // Note: You'll need to handle image uploads differently
  getCategories: `${BASE_URL}/categories/`,
};

const COLORS = {
  primary: '#6C63FF',
  secondary: '#25CED1',
  accent: '#FF8576',
  success: '#48BB78',
  warning: '#F6AD55',
  background: '#F5F7FA',
  white: '#FFFFFF',
  gray: '#718096',
  dark: '#2A2B47',
};

const CONDITIONS = ['New', 'Like New', 'Used', 'Good'];

export default function PostScreen() {
  const { isAuthenticated, user, setUserProducts, authToken, logout } = useApp(); // Make sure authToken is available in your context
  const router = useRouter();

  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [categories, setCategories] = useState<{ id: number, name: string }[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedCondition, setSelectedCondition] = useState<string>('');
  const [categoryModalVisible, setCategoryModalVisible] = useState(false);
  const [conditionModalVisible, setConditionModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedCategoryObj, setSelectedCategoryObj] = useState<{ id: number, name: string } | null>(null); // For full category object
  const [status, setStatus] = useState('good');
  const titleRef = useRef<TextInput>(null);
  const priceRef = useRef<TextInput>(null);
  const descriptionRef = useRef<TextInput>(null);
  const locationRef = useRef<TextInput>(null);

  // Function to handle moving to next field
  const focusNextField = (nextField: React.RefObject<TextInput>) => {
    nextField.current?.focus();
  };
  // Fetch categories from your Django backend
  React.useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await api.get<{ id: number; name: string }[]>('/categories/');
        setCategories(response.data);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
        if (axios.isAxiosError(error)) {
          if (error.response?.status === 401) {
            Alert.alert('Session Expired', 'Please login again');
            logout();
            router.replace('/auth/login');
          }
        }
        Alert.alert('Error', 'Failed to load categories');
      }
    };

    fetchCategories();
  }, []);

  const navigateToLogin = () => {
    router.push('/auth/login');
  };

  const pickImage = async () => {
    if (images.length >= 5) {
      Alert.alert('Maximum 5 images allowed');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7,
    });

    if (!result.canceled) {
      setImages([...images, result.assets[0].uri]);
    }
  };

  const takePhoto = async () => {
    if (images.length >= 5) {
      Alert.alert('Maximum 5 images allowed');
      return;
    }

    let result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7,
    });

    if (!result.canceled) {
      setImages([...images, result.assets[0].uri]);
    }
  };

  const removeImage = (index: number) => {
    const newImages = [...images];
    newImages.splice(index, 1);
    setImages(newImages);
  };

  const uploadImages = async (imageUris: string[]) => {
    const uploadedImages: string[] = [];

    for (const uri of imageUris) {
      const formData = new FormData();
      // Create a proper file object for React Native
      const file = {
        uri,
        name: `image_${Date.now()}.jpg`,
        type: 'image/jpeg',
      } as any;

      formData.append('images', file);

      try {
        const response = await axios.post(API_ENDPOINTS.uploadImage, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
            'Authorization': `Bearer ${authToken}`,
          },
        });
        uploadedImages.push(response.data.url);
      } catch (error) {
        console.error('Image upload failed:', error);
        throw error;
      }
    }

    return uploadedImages;
  };

  const handlePost = async () => {

    if (!title || !price || !description || !selectedCategory || !selectedCondition || !location) {
      Alert.alert('Error', 'Please fill all required fields.');
      return;
    }

    if (images.length === 0) {
      Alert.alert('Error', 'Please add at least one photo.');
      return;
    }

    setIsLoading(true);

    try {
      const formData = new FormData();

      // Append product data
      formData.append('title', title);
      formData.append('price', price);
      formData.append('description', description);
      formData.append('category', selectedCategoryObj?.id.toString() || '0');
      formData.append('status', status);
      formData.append('condition', selectedCondition);
      formData.append('location', location);

      // Append images
      images.forEach((uri, index) => {
        formData.append('images', {
          uri,
          name: `image_${index}_${Date.now()}.jpg`,
          type: 'image/jpeg',
        } as any); // Type assertion for React Native FormData
      });

      console.log('Posting with data:', { title, price, description, selectedCategory, selectedCondition, location, images });

      const response = await api.post('/user-products/', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          if (progressEvent.total) {
            const progress = Math.round((progressEvent.loaded / progressEvent.total) * 100);
            setUploadProgress(progress);
          }
        },
      });

      if (response.data) {
        const res = await api.get('/user-products/');
        setUserProducts(res.data);
      }

      // Ajoute ce bloc pour vider les champs :
      setTitle('');
      setPrice('');
      setDescription('');
      setLocation('');
      setImages([]);
      setSelectedCategory('');
      setSelectedCategoryObj(null);
      setSelectedCondition('');
      setStatus('good');

      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Your product has been posted successfully!',
      });
      router.replace('/');
    } catch (error: unknown) {
      console.error('Failed to post product:', error);
      let errorMessage = 'Failed to post product. Please try again.';

      if (axios.isAxiosError(error)) {
        if (error.response?.status === 401) {
          errorMessage = 'Please log in to post products.';
        } else if (error.response?.data) {
          errorMessage = typeof error.response.data === 'string'
            ? error.response.data
            : JSON.stringify(error.response.data);
        }
      } else if (error instanceof Error) {
        errorMessage = error.message;
      }

      Alert.alert('Error', errorMessage);
    } finally {
      setIsLoading(false);
      setUploadProgress(0);
    }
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
      <View style={styles.headerContainer}>
  <View style={styles.header}>
    <Text style={styles.title}>Create New Listing</Text>
    <View style={styles.headerDivider} />
    <Text style={styles.subtitle}>Fill in the details to showcase your item</Text>
  </View>
</View>
      {isLoading && (
        <View style={styles.loadingOverlay}>
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={COLORS.primary} />
            <Text style={styles.loadingText}>
              {uploadProgress > 0 ? `Uploading images... ${uploadProgress}%` : 'Posting your product...'}
            </Text>
          </View>
        </View>
      )}

      <ScrollView
        style={styles.form}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.formContent}
      >
        {/* Photos Section */}
        <View style={styles.photosSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Photos</Text>
            <Text style={styles.photoCounter}>
              {images.length}/5 added
            </Text>
          </View>
          <Text style={styles.sectionDescription}>
            Show your item in the best light. Add clear photos from different angles.
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.photoScrollContainer}
          >
            {/* Display uploaded images */}
            {images.map((uri, index) => (
              <View key={index} style={styles.imageCard}>
                <Image source={{ uri }} style={styles.image} />
                <TouchableOpacity
                  style={styles.removeImageButton}
                  onPress={() => removeImage(index)}
                >
                  <View style={styles.removeImageIcon}>
                    <X size={16} color={COLORS.white} />
                  </View>
                </TouchableOpacity>
              </View>
            ))}

            {/* Add photo buttons */}
            {images.length < 5 && (
              <View style={styles.addPhotoButtons}>
                <TouchableOpacity
                  style={[styles.photoUploadCard, styles.cameraButton]}
                  onPress={takePhoto}
                >
                  <View style={styles.uploadIconContainer}>
                    <Camera size={28} color={COLORS.primary} />
                  </View>
                  <Text style={styles.uploadButtonText}>Take Photo</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.photoUploadCard, styles.libraryButton]}
                  onPress={pickImage}
                >
                  <View style={styles.uploadIconContainer}>
                    <ImagePlus size={28} color={COLORS.primary} />
                  </View>
                  <Text style={styles.uploadButtonText}>Choose from Library</Text>
                </TouchableOpacity>
              </View>
            )}
          </ScrollView>

          {/* Progress indicator */}
          {images.length > 0 && (
            <View style={styles.progressContainer}>
              {[...Array(5)].map((_, index) => (
                <View
                  key={`progress-${index}`}
                  style={[
                    styles.progressDot,
                    index < images.length ? styles.progressDotActive : null
                  ]}
                />
              ))}
            </View>
          )}
        </View>

        {/* Title Section */}
        <View style={styles.inputContainer}>
          <View style={styles.labelContainer}>
            <Text style={styles.sectionTitle}>Item Title</Text>
            <Text style={styles.characterCount}>{title.length}/60</Text>
          </View>
          <View style={styles.inputWrapper}>
            <TextInput
              ref={titleRef}
              style={styles.textInput}
              placeholder="e.g. Wooden chair"
              placeholderTextColor={COLORS.gray}
              value={title}
              onChangeText={setTitle}
              maxLength={60}
              returnKeyType="next"
              onSubmitEditing={() => focusNextField(priceRef)}
              blurOnSubmit={false}
            />
            <Edit3 size={20} color={COLORS.primary} style={styles.inputIcon} />
          </View>
        </View>

        {/* Price Section */}
        <View style={styles.inputContainer}>
          <Text style={styles.sectionTitle}>Price</Text>
          <View style={[styles.inputWrapper, styles.priceInputWrapper]}>
            <FontAwesome5 name="wallet" size={20} color={COLORS.primary} style={styles.currencyIcon} />
            <TextInput
              ref={priceRef}
              style={[styles.textInput, styles.priceInput]}
              placeholder="0.00"
              keyboardType="numeric"
              placeholderTextColor={COLORS.gray}
              value={price}
              onChangeText={(text) => {
                // Basic price formatting
                const formatted = text.replace(/[^0-9.]/g, '');
                setPrice(formatted);
              }}
              returnKeyType="next"
              onSubmitEditing={() => focusNextField(descriptionRef)}
              blurOnSubmit={false}
            />
            <Text style={styles.currencyText}>MAD</Text>
          </View>
        </View>

        {/* Category Section */}
        <View style={styles.inputContainer}>
          <Text style={styles.sectionTitle}>Category</Text>
          <TouchableOpacity
            style={styles.selector}
            onPress={() => setCategoryModalVisible(true)}
            activeOpacity={0.7}
          >
            <View style={styles.selectorIconContainer}>
              <Layers size={20} color={COLORS.primary} />
            </View>
            <Text style={selectedCategory ? styles.selectorTextSelected : styles.selectorText}>
              {selectedCategory || 'Select product category'}
            </Text>
            <ChevronRight size={20} color={COLORS.gray} style={styles.selectorArrow} />
          </TouchableOpacity>
        </View>

        {/* Condition Section */}
        <View style={styles.inputContainer}>
          <Text style={styles.sectionTitle}>Item Condition</Text>
          <TouchableOpacity
            style={styles.selector}
            onPress={() => setConditionModalVisible(true)}
            activeOpacity={0.7}
          >
            <View style={styles.selectorIconContainer}>
              <Activity size={20} color={COLORS.primary} />
            </View>
            <Text style={selectedCondition ? styles.selectorTextSelected : styles.selectorText}>
              {selectedCondition || 'Select condition'}
            </Text>
            <ChevronRight size={20} color={COLORS.gray} style={styles.selectorArrow} />
          </TouchableOpacity>
        </View>

        {/* Location Section */}
        <View style={styles.inputContainer}>
          <View style={styles.labelContainer}>
            <Text style={styles.sectionTitle}>Location</Text>
            <TouchableOpacity onPress={() => {/* Add location detection logic */ }}>
              <Text style={styles.locationActionText}>
                <Navigation size={16} color={COLORS.primary} /> Use Current
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.inputWrapper}>
            <MapPin size={20} color={COLORS.primary} style={styles.inputIconLeft} />
            <TextInput
              ref={locationRef}
              style={styles.textInput}
              placeholder="e.g. Casablanca"
              placeholderTextColor={COLORS.gray}
              value={location}
              onChangeText={setLocation}
              returnKeyType="next"
              onSubmitEditing={() => focusNextField(descriptionRef)}
              blurOnSubmit={false}
            />
            {location.length > 0 && (
              <TouchableOpacity onPress={() => setLocation('')}>
                <X size={18} color={COLORS.gray} style={styles.inputIconRight} />
              </TouchableOpacity>
            )}
          </View>
          <Text style={styles.locationHint}>
            This helps buyers find items near them
          </Text>
        </View>

        {/* Description Section */}
        <View style={styles.inputContainer}>
          <View style={styles.labelContainer}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.characterCount}>{description.length}/500</Text>
          </View>
          <View style={[styles.inputWrapper, styles.descriptionWrapper]}>
            <TextInput
              ref={descriptionRef}
              style={[styles.textInput, styles.textArea]}
              placeholder="• Include key features
• Mention any flaws
• Note included accessories
• Be specific about condition"
              placeholderTextColor={COLORS.gray}
              multiline={true}
              numberOfLines={6}
              textAlignVertical="top"
              value={description}
              onChangeText={setDescription}
              maxLength={500}
              returnKeyType="done"
              onSubmitEditing={() => Keyboard.dismiss()}
            />
            <FileText size={20} color={COLORS.primary} style={styles.descriptionIcon} />
          </View>
          <Text style={styles.descriptionHint}>
            Great descriptions get 30% more responses
          </Text>
        </View>

      </ScrollView>

      {/* Floating Submit Button */}
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={handlePost}
        disabled={isLoading}
      >
        <Text style={styles.floatingButtonText}>Post</Text>
      </TouchableOpacity>

      {/* Category Modal */}
      <Modal visible={categoryModalVisible} transparent={true} animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select Category</Text>
            <TouchableOpacity
              onPress={() => setCategoryModalVisible(false)}
              style={styles.closeButton}
            >
              <X size={24} color={COLORS.dark} />
            </TouchableOpacity>
          </View>
          <View style={styles.searchContainer}>
            <Search size={18} color={COLORS.gray} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search categories..."
              placeholderTextColor={COLORS.gray}
            />
          </View>
          <FlatList
            data={categories}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.modalItem,
                  selectedCategory === item.name && styles.modalItemSelected
                ]}
                onPress={() => {
                  setSelectedCategory(item.name);
                  setSelectedCategoryObj(item);
                  setCategoryModalVisible(false);
                }}
              >
                <View style={styles.categoryIcon}>
                  <Tag size={18} color={selectedCategory === item.name ? COLORS.white : COLORS.primary} />
                </View>
                <Text style={[
                  styles.modalText,
                  selectedCategory === item.name && { color: COLORS.white }
                ]}>
                  {item.name}
                </Text>
                {selectedCategory === item.name ? (
                  <Check size={20} color={COLORS.white} />
                ) : (
                  <ChevronRight size={20} color={COLORS.gray} />
                )}
              </TouchableOpacity>
            )}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            contentContainerStyle={styles.modalListContent}
          />
        </View>
      </Modal>

      {/* Condition Modal */}
      <Modal visible={conditionModalVisible} transparent={true} animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select Condition</Text>
            <TouchableOpacity
              onPress={() => setConditionModalVisible(false)}
              style={styles.closeButton}
            >
              <X size={24} color={COLORS.dark} />
            </TouchableOpacity>
          </View>
          <FlatList
            data={CONDITIONS}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.modalItem,
                  selectedCondition === item && styles.modalItemSelected
                ]}
                onPress={() => {
                  setSelectedCondition(item);
                  setConditionModalVisible(false);
                }}
              >
                <View style={styles.conditionIcon}>
                  <Shield size={18} color={selectedCondition === item ? COLORS.white : COLORS.primary} />
                </View>
                <Text style={[
                  styles.modalText,
                  selectedCondition === item && { color: COLORS.white }
                ]}>
                  {item}
                </Text>
                {selectedCondition === item ? (
                  <Check size={20} color={COLORS.white} />
                ) : (
                  <ChevronRight size={20} color={COLORS.gray} />
                )}
              </TouchableOpacity>
            )}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            contentContainerStyle={styles.modalListContent}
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
  headerContainer: {
  backgroundColor: COLORS.white,
  paddingBottom: 8,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.05,
  shadowRadius: 6,
  elevation: 3,
  zIndex: 10,
},
header: {
  paddingHorizontal: 24,
  paddingTop: 16,
},
title: {
  fontSize: 28,
  fontFamily: 'Inter-Bold',
  color: COLORS.dark,
  letterSpacing: -0.5,
  marginBottom: 4,
  fontWeight: '600',
},
subtitle: {
  fontSize: 14,
  fontFamily: 'Inter-Medium',
  color: COLORS.gray,
  marginTop: 6,
},
headerDivider: {
  height: 3,
  width: 40,
  backgroundColor: COLORS.primary,
  borderRadius: 3,
  marginVertical: 8,
},

  photosSection: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  photoCounter: {
    fontSize: 14,
    color: COLORS.gray,
    fontFamily: 'Inter-Medium',
  },
  photoScrollContainer: {
    paddingVertical: 12,
  },
  imageCard: {
    width: 120,
    height: 120,
    borderRadius: 12,
    marginRight: 12,
    backgroundColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    position: 'relative',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  removeImageButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 10,
  },
  removeImageIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addPhotoButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  photoUploadCard: {
    width: 120,
    height: 120,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
  },
  cameraButton: {
    borderColor: COLORS.primary,
    backgroundColor: 'rgba(108, 99, 255, 0.1)',
  },
  libraryButton: {
    borderColor: COLORS.success,
    backgroundColor: 'rgba(37, 206, 209, 0.1)',
  },
  uploadIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  uploadButtonText: {
    fontSize: 12,
    color: COLORS.dark,
    fontFamily: 'Inter-Medium',
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.gray + '40', // Adds transparency
  },
  progressDotActive: {
    backgroundColor: COLORS.primary,
  },
  authContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  authTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.dark,
    marginTop: 20,
  },
  authText: {
    fontSize: 16,
    color: COLORS.gray,
    textAlign: 'center',
    marginVertical: 15,
    lineHeight: 22,
  },
  authButton: {
    marginTop: 10,
    width: '100%',
  },
 
  form: {
    flex: 1,
  },
  formContent: {
    padding: 16,
    paddingBottom: 100,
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
    borderColor: '#eee',
  },
  photoText: {
    fontSize: 14,
    color: COLORS.gray,
    marginTop: 8,
  },
  imageContainer: {
    width: '48%',
    height: 120,
    marginBottom: 16,
    position: 'relative',
  },
  removeImageText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    lineHeight: 20,
  },
  inputContainer: {
    marginBottom: 24,
  },
  labelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  characterCount: {
    fontSize: 12,
    color: COLORS.gray,
    fontFamily: 'Inter-Regular',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 56,
    borderWidth: 1,
    borderColor: COLORS.gray + '20',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: COLORS.dark,
    fontFamily: 'Inter-Medium',
    paddingVertical: 0, // Important for Android
  },
  inputIcon: {
    marginLeft: 12,
  },
  priceInputWrapper: {
    paddingHorizontal: 0,
  },
  priceInput: {
    paddingLeft: 12,
  },
  currencyIcon: {
    marginLeft: 16,
    marginRight: 8,
  },
  currencyText: {
    fontSize: 14,
    color: COLORS.gray,
    fontFamily: 'Inter-Medium',
    marginRight: 16,
    marginLeft: 8,
  },
  selector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 56,
    borderWidth: 1,
    borderColor: COLORS.gray + '20',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  selectorIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primary + '10',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  selectorText: {
    flex: 1,
    fontSize: 16,
    color: COLORS.gray,
    fontFamily: 'Inter-Regular',
  },
  selectorTextSelected: {
    flex: 1,
    fontSize: 16,
    color: COLORS.dark,
    fontFamily: 'Inter-Medium',
  },
  selectorArrow: {
    marginLeft: 12,
  },

  priceTextInput: {
    flex: 1,
    padding: 12,
    fontSize: 16,
    color: COLORS.dark,
  },
  locationInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#eee',
    marginBottom: 24,
    paddingHorizontal: 12,
  },
  locationTextInput: {
    flex: 1,
    padding: 12,
    fontSize: 16,
    color: COLORS.dark,
    marginLeft: 8,
  },
  selectorIcon: {
    marginLeft: 8,
  },
  locationActionText: {
    fontSize: 13,
    color: COLORS.primary,
    fontFamily: 'Inter-SemiBold',
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputIconLeft: {
    marginRight: 12,
  },
  inputIconRight: {
    marginLeft: 12,
  },
  locationHint: {
    fontSize: 12,
    color: COLORS.gray,
    fontFamily: 'Inter-Regular',
    marginTop: 8,
    marginLeft: 4,
  },
  descriptionWrapper: {
    height: 180,
    alignItems: 'flex-start',
    paddingTop: 16,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: COLORS.white,
    marginTop: 60, // Gives space for iOS notch
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontFamily: 'Inter-SemiBold',
    color: COLORS.dark,
  },
  closeButton: {
    padding: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.gray + '10',
    borderRadius: 10,
    paddingHorizontal: 16,
    height: 48,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: COLORS.dark,
    fontFamily: 'Inter-Regular',
  },
  modalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  modalItemSelected: {
    backgroundColor: COLORS.primary,
  },
  categoryIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  conditionIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  modalText: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: COLORS.dark,
  },
  separator: {
    height: 1,
    backgroundColor: COLORS.gray + '15',
  },
  modalListContent: {
    paddingBottom: 40,
  },
  textArea: {
    height: '100%',
    textAlign: 'left',
    paddingRight: 40,
  },
  descriptionIcon: {
    position: 'absolute',
    top: 16,
    right: 16,
  },
  descriptionHint: {
    fontSize: 12,
    color: COLORS.gray,
    fontFamily: 'Inter-Regular',
    marginTop: 8,
    marginLeft: 4,
    fontStyle: 'italic',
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  loadingContainer: {
    backgroundColor: COLORS.white,
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    elevation: 4,
  },

  loadingText: {
    marginTop: 10,
    color: COLORS.dark,
  },
});