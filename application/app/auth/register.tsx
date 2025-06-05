import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '@/constants/theme';
import Button from '@/components/Button';
import { X, Eye, EyeOff, ChevronLeft, User, Mail, Phone, Lock, Check } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useApp } from '@/context/AppContext';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../api';
import Toast from 'react-native-toast-message';

export default function RegisterScreen() {
  const router = useRouter();
  const { login } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female'>('Male');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Create refs for each input field
  const emailRef = useRef<TextInput>(null);
  const phoneRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);
  const confirmPasswordRef = useRef<TextInput>(null);

  const handleRegister = async () => {
    setIsLoading(true);
    
    if (!name || !email || !phone || !password || !confirmPassword) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Please fill all fields',
        position: 'top',
      });
      setIsLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Passwords do not match',
        position: 'top',
      });
      setIsLoading(false);
      return;
    }

    try {
      const { data } = await api.post('/register/', {
        fullname: name,
        email,
        phone,
        gender,
        password,
      });

      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Registration successful!',
        position: 'top',
      });

      await AsyncStorage.setItem('access_token', data.access_token);
      login(data.token);

      setTimeout(() => {
        router.push('/');
      }, 1500);
    } catch (error) {
      console.error('Registration error:', error);
      
      let errorMessage = 'Something went wrong.';
      if (error && typeof error === 'object' && 'response' in error) {
        const responseError = error as { response?: { data?: any } };
        const data = responseError.response?.data;
        if (typeof data === 'object' && data !== null) {
          errorMessage = Object.entries(data)
            .map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : value}`)
            .join('\n');
        }
      }

      Toast.show({
        type: 'error',
        text1: 'Registration failed',
        text2: errorMessage,
        position: 'top',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const navigateToLogin = () => {
    router.push('/auth/login');
  };

  // Function to handle "Enter" key press
  const handleKeyPress = (event: any, nextRef: React.RefObject<TextInput> | null) => {
    if (event.nativeEvent.key === 'Enter') {
      if (nextRef && nextRef.current) {
        nextRef.current.focus();
      } else {
        // If no nextRef is provided (last field), submit the form
        handleRegister();
      }
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Animated.View 
        style={styles.header}
        entering={FadeIn.duration(500)}
      >
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => router.push('/auth/login')}
        >
          <ChevronLeft size={24} color={theme.colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Create account</Text>
        <TouchableOpacity 
          style={styles.closeButton} 
          onPress={() => router.back()}
        >
          <X size={24} color={theme.colors.gray[700]} />
        </TouchableOpacity>
      </Animated.View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Animated.View 
          entering={FadeInDown.delay(100).duration(500)}
          style={styles.form}
        >
          {/* Name Field */}
          <Animated.View entering={FadeInDown.delay(200).duration(500)}>
            <Text style={styles.label}>Full Name</Text>
            <View style={styles.inputContainer}>
              <User size={20} color={theme.colors.gray[500]} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Your name"
                value={name}
                onChangeText={setName}
                placeholderTextColor={theme.colors.gray[500]}
                returnKeyType="next"
                onSubmitEditing={() => emailRef.current?.focus()}
                blurOnSubmit={false}
              />
            </View>
          </Animated.View>

          {/* Email Field */}
          <Animated.View entering={FadeInDown.delay(300).duration(500)}>
            <Text style={styles.label}>Email</Text>
            <View style={styles.inputContainer}>
              <Mail size={20} color={theme.colors.gray[500]} style={styles.inputIcon} />
              <TextInput
                ref={emailRef}
                style={styles.input}
                placeholder="Your email"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                placeholderTextColor={theme.colors.gray[500]}
                returnKeyType="next"
                onSubmitEditing={() => phoneRef.current?.focus()}
                blurOnSubmit={false}
              />
            </View>
          </Animated.View>

          {/* Phone Field */}
          <Animated.View entering={FadeInDown.delay(400).duration(500)}>
            <Text style={styles.label}>Phone Number</Text>
            <View style={styles.inputContainer}>
              <Phone size={20} color={theme.colors.gray[500]} style={styles.inputIcon} />
              <TextInput
                ref={phoneRef}
                style={styles.input}
                placeholder="Your phone number"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                placeholderTextColor={theme.colors.gray[500]}
                returnKeyType="next"
                onSubmitEditing={() => passwordRef.current?.focus()}
                blurOnSubmit={false}
              />
            </View>
          </Animated.View>

          {/* Gender Field */}
          <Animated.View entering={FadeInDown.delay(500).duration(500)}>
            <Text style={styles.label}>Gender</Text>
            <View style={styles.genderContainer}>
              <TouchableOpacity
                style={[
                  styles.genderButton,
                  gender === 'Male' && styles.genderButtonActive
                ]}
                onPress={() => setGender('Male')}
              >
                <Text style={[
                  styles.genderText,
                  gender === 'Male' && styles.genderTextActive
                ]}>
                  Male
                </Text>
                {gender === 'Male' && (
                  <Check size={16} color={theme.colors.white} style={styles.genderCheck} />
                )}
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.genderButton,
                  gender === 'Female' && styles.genderButtonActive
                ]}
                onPress={() => setGender('Female')}
              >
                <Text style={[
                  styles.genderText,
                  gender === 'Female' && styles.genderTextActive
                ]}>
                  Female
                </Text>
                {gender === 'Female' && (
                  <Check size={16} color={theme.colors.white} style={styles.genderCheck} />
                )}
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Password Field */}
          <Animated.View entering={FadeInDown.delay(600).duration(500)}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.inputContainer}>
              <Lock size={20} color={theme.colors.gray[500]} style={styles.inputIcon} />
              <TextInput
                ref={passwordRef}
                style={styles.passwordInput}
                placeholder="Create a password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                placeholderTextColor={theme.colors.gray[500]}
                returnKeyType="next"
                onSubmitEditing={() => confirmPasswordRef.current?.focus()}
                blurOnSubmit={false}
              />
              <TouchableOpacity 
                style={styles.eyeButton}
                onPress={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff size={20} color={theme.colors.gray[600]} />
                ) : (
                  <Eye size={20} color={theme.colors.gray[600]} />
                )}
              </TouchableOpacity>
            </View>
            <Text style={styles.passwordHint}>
              Password must be at least 8 characters
            </Text>
          </Animated.View>

          {/* Confirm Password Field */}
          <Animated.View entering={FadeInDown.delay(700).duration(500)}>
            <Text style={styles.label}>Confirm Password</Text>
            <View style={styles.inputContainer}>
              <Lock size={20} color={theme.colors.gray[500]} style={styles.inputIcon} />
              <TextInput
                ref={confirmPasswordRef}
                style={styles.passwordInput}
                placeholder="Confirm your password"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showConfirmPassword}
                placeholderTextColor={theme.colors.gray[500]}
                returnKeyType="done"
                onSubmitEditing={handleRegister}
              />
              <TouchableOpacity 
                style={styles.eyeButton}
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? (
                  <EyeOff size={20} color={theme.colors.gray[600]} />
                ) : (
                  <Eye size={20} color={theme.colors.gray[600]} />
                )}
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Register Button */}
          <Animated.View entering={FadeInDown.delay(800).duration(500)}>
            <Button
              title={isLoading ? "Creating account..." : "Create account"}
              onPress={handleRegister}
              size="large"
              fullWidth
              style={styles.registerButton}
              disabled={isLoading}
              loading={isLoading}
            />
          </Animated.View>

          {/* Login Link */}
          <Animated.View 
            style={styles.loginSection}
            entering={FadeInDown.delay(900).duration(500)}
          >
            <Text style={styles.loginText}>Already have an account?</Text>
            <TouchableOpacity onPress={navigateToLogin}>
              <Text style={styles.loginLink}>Log in</Text>
            </TouchableOpacity>
          </Animated.View>
        </Animated.View>
      </ScrollView>
      
      <Toast />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.white,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray[200],
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    left: theme.spacing.lg,
    padding: 4,
  },
  title: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: theme.fontSize.xl,
    color: theme.colors.black,
  },
  closeButton: {
    position: 'absolute',
    right: theme.spacing.lg,
    padding: 4,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: theme.spacing.xxl,
  },
  form: {
    padding: theme.spacing.lg,
  },
  label: {
    fontFamily: 'Inter-SemiBold',
    fontSize: theme.fontSize.sm,
    color: theme.colors.gray[800],
    marginBottom: theme.spacing.xs,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.gray[100],
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.lg,
  },
  inputIcon: {
    marginLeft: theme.spacing.md,
  },
  input: {
    flex: 1,
    padding: theme.spacing.md,
    fontFamily: 'Inter-Regular',
    fontSize: theme.fontSize.md,
    color: theme.colors.black,
  },
  passwordInput: {
    flex: 1,
    padding: theme.spacing.md,
    fontFamily: 'Inter-Regular',
    fontSize: theme.fontSize.md,
    color: theme.colors.black,
    paddingRight: theme.spacing.xl,
  },
  genderContainer: {
    flexDirection: 'row',
    marginBottom: theme.spacing.lg,
    gap: theme.spacing.sm,
  },
  genderButton: {
    flex: 1,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.gray[100],
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  genderButtonActive: {
    backgroundColor: theme.colors.primary,
  },
  genderText: {
    fontFamily: 'Inter-Regular',
    fontSize: theme.fontSize.md,
    color: theme.colors.gray[800],
  },
  genderTextActive: {
    color: theme.colors.white,
    fontFamily: 'Inter-SemiBold',
  },
  genderCheck: {
    marginLeft: theme.spacing.xs,
  },
  eyeButton: {
    position: 'absolute',
    right: theme.spacing.md,
    padding: 10,
  },
  passwordHint: {
    fontFamily: 'Inter-Regular',
    fontSize: theme.fontSize.xs,
    color: theme.colors.gray[600],
    marginBottom: theme.spacing.lg,
    marginTop: -theme.spacing.md,
  },
  registerButton: {
    marginBottom: theme.spacing.xl,
    marginTop: theme.spacing.sm,
  },
  loginSection: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  loginText: {
    fontFamily: 'Inter-Regular',
    fontSize: theme.fontSize.sm,
    color: theme.colors.gray[600],
  },
  loginLink: {
    fontFamily: 'Inter-SemiBold',
    fontSize: theme.fontSize.sm,
    color: theme.colors.primary,
    marginLeft: theme.spacing.xs,
  },
});