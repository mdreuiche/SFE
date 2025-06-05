import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, ActivityIndicator, Image, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useApp } from '@/context/AppContext';
import { theme } from '@/constants/theme';
import api from '../api';
import * as ImagePicker from 'expo-image-picker';
import { Picker } from '@react-native-picker/picker';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function AccountInformationScreen() {
  const { profile, setUser, setProfile } = useApp();
  const [fullname, setName] = useState(profile?.fullname || '');
  const [email, setEmail] = useState(profile?.email || '');
  const [gender, setGender] = useState(profile?.gender || '');
  const [phone, setPhone] = useState(profile?.phone || '');
  const [profilePic, setProfilePic] = useState(profile?.profile_picture || '');
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const router = useRouter();

  const handlePickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission required', 'We need access to your photos to change your profile picture.');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    
    if (!result.canceled) {
      setProfilePic(result.assets[0].uri);
      setIsEditing(true);
    }
  };

  const handleSave = async () => {
    if (!fullname.trim()) {
      Alert.alert('Validation Error', 'Please enter your name');
      return;
    }
    
    if (!email.trim()) {
      Alert.alert('Validation Error', 'Please enter your email');
      return;
    }
    
    setLoading(true);
    try {
      let formData = new FormData();
      formData.append('fullname', fullname);
      formData.append('email', email);
      formData.append('gender', gender);
      formData.append('phone', phone);
      
      if (profilePic && !profilePic.startsWith('http')) {
        formData.append('profile_picture', {
          uri: profilePic,
          name: 'profile.jpg',
          type: 'image/jpeg',
        } as any);
      }
      
      const res = await api.put('/profile/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      
      const profileRes = await api.get('/profile/');
      setUser(profileRes.data);
      setProfile(profileRes.data);
      setProfilePic(profileRes.data.profile_picture || '');
      setIsEditing(false);
      
      Alert.alert('Success', 'Your information has been updated successfully!', [
        { text: 'OK', onPress: () => router.back() }
      ]);
    } catch (e) {
      console.error(e);
      Alert.alert('Error', (e as any).response?.data?.message || "Couldn't update your information. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleFieldChange = (field: string, value: string) => {
    setIsEditing(true);
    switch (field) {
      case 'fullname': setName(value); break;
      case 'email': setEmail(value); break;
      case 'gender': setGender(value); break;
      case 'phone': setPhone(value); break;
    }
  };

  if (!profile) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.container}>
          <Text style={styles.screenTitle}>Account Information</Text>
          
          <TouchableOpacity style={styles.avatarContainer} onPress={handlePickImage}>
            <View style={styles.avatarWrapper}>
              {profilePic ? (
                <Image 
                  source={{ uri: profilePic || 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' }} 
                  style={styles.avatar} 
                />
              ) : (
                <View style={styles.avatarPlaceholder}>
                  <Ionicons name="person" size={40} color="#aaa" />
                </View>
              )}
              <View style={styles.cameraIcon}>
                <Ionicons name="camera" size={20} color="#fff" />
              </View>
            </View>
            <Text style={styles.avatarEditText}>Change profile picture</Text>
          </TouchableOpacity>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={styles.input}
              value={fullname}
              onChangeText={(text) => handleFieldChange('fullname', text)}
              placeholder="Enter your full name"
              placeholderTextColor={theme.colors.gray[400]}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Email Address</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={(text) => handleFieldChange('email', text)}
              placeholder="Enter your email"
              placeholderTextColor={theme.colors.gray[400]}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Gender</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={gender}
                onValueChange={(value) => handleFieldChange('gender', value)}
                style={styles.picker}
                dropdownIconColor={theme.colors.gray[500]}
              >
                <Picker.Item label="Select your gender" value="" />
                <Picker.Item label="Male" value="Male" />
                <Picker.Item label="Female" value="Female" />
                <Picker.Item label="Other" value="Other" />
                <Picker.Item label="Prefer not to say" value="Prefer not to say" />
              </Picker>
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              style={styles.input}
              value={phone}
              onChangeText={(text) => handleFieldChange('phone', text)}
              placeholder="Enter your phone number"
              placeholderTextColor={theme.colors.gray[400]}
              keyboardType="phone-pad"
              maxLength={15}
            />
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.saveButton, (!isEditing || loading) && styles.disabledButton]}
              onPress={handleSave}
              disabled={!isEditing || loading}
              activeOpacity={0.8}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.saveButtonText}>Save Changes</Text>
              )}
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => router.back()}
              activeOpacity={0.8}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  container: {
    padding: 24,
    backgroundColor: '#fff',
    flex: 1,
  },
  screenTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 24,
    color: theme.colors.black,
    marginBottom: 32,
    textAlign: 'center',
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    marginBottom: 8,
    color: theme.colors.gray[600],
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.gray[200],
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    backgroundColor: '#fff',
    color: theme.colors.black,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  buttonContainer: {
    marginTop: 24,
  },
  saveButton: {
    backgroundColor: theme.colors.primary,
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
  },
  disabledButton: {
    opacity: 0.6,
  },
  saveButtonText: {
    color: '#fff',
    fontFamily: 'Inter-Bold',
    fontSize: 16,
  },
  cancelButton: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
    borderWidth: 1,
    borderColor: theme.colors.gray[300],
  },
  cancelButtonText: {
    color: theme.colors.gray[600],
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatarWrapper: {
    position: 'relative',
    marginBottom: 12,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  avatarPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: theme.colors.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.gray[200],
  },
  cameraIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: theme.colors.primary,
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  avatarEditText: {
    color: theme.colors.primary,
    fontSize: 14,
    fontFamily: 'Inter-Medium',
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: theme.colors.gray[200],
    borderRadius: 12,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
    overflow: 'hidden',
  },
  picker: {
    height: 52,
    color: theme.colors.black,
  },
});