import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image, KeyboardAvoidingView, Platform, ScrollView, Dimensions, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '@/constants/theme';
import Button from '@/components/Button';
import { X, Eye, EyeOff, Mail, Lock, ChevronRight, User, Smartphone } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useApp } from '@/context/AppContext';
import Animated, { FadeInDown, FadeIn, SlideInLeft, SlideInRight, Easing } from 'react-native-reanimated';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../api';
import * as Animatable from 'react-native-animatable';
import { LinearGradient } from 'expo-linear-gradient';
import LottieView from 'lottie-react-native';

const { width, height } = Dimensions.get('window');

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [loginMethod, setLoginMethod] = useState('email'); // 'email' or 'phone'

  const passwordInputRef = useRef<TextInput>(null);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    
    setIsLoading(true);
    try {
      const { data } = await api.post('/login/', {
        [loginMethod === 'email' ? 'email' : 'phone']: email,
        password,
      });
  
      await AsyncStorage.setItem('access_token', data.access_token);
      await AsyncStorage.setItem('refresh_token', data.refresh_token);
      login(data.access_token);
      router.replace('/');
    } catch (error) {
      console.error('Login error:', error);
    
      if (error && typeof error === 'object' && 'response' in error) {
        const responseError = error as { response?: { data?: { detail?: string } } };
        Alert.alert('Login failed', responseError.response?.data?.detail || 'Something went wrong.');
      } else {
        Alert.alert('Login failed', 'Something went wrong.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const navigateToRegister = () => {
    router.push('/auth/register');
  };
  
  const navigateToForgotPassword = () => {
    router.push('/auth/forgot-password'); 
  };

  const toggleLoginMethod = () => {
    setLoginMethod(prev => prev === 'email' ? 'phone' : 'email');
    setEmail('');
  };

  const handleEmailSubmit = () => {
    passwordInputRef.current?.focus();
  };

  return (
    <LinearGradient
      colors={['#f8f9fa', '#e9ecef']}
      style={styles.container}
    >
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContainer}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Animated background elements */}
            <Animated.View 
              entering={FadeIn.duration(1000).easing(Easing.ease)}
              style={styles.backgroundCircle1}
            />
            <Animated.View 
              entering={FadeIn.delay(200).duration(1000).easing(Easing.ease)}
              style={styles.backgroundCircle2}
            />

            {/* Header with close button */}
            <Animated.View 
              entering={SlideInLeft.duration(500)}
              style={styles.header}
            >
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => router.back()}
                activeOpacity={0.7}
              >
                <X size={28} color={theme.colors.gray[600]} strokeWidth={2.5} />
              </TouchableOpacity>
            </Animated.View>

            {/* Animated logo/illustration */}
            <Animated.View 
              entering={FadeIn.duration(800).springify()}
              style={styles.logoContainer}
            >
              <LottieView
                source={require('@/assets/animations/login-animation.json')}
                autoPlay
                loop
                style={styles.lottie}
              />
            </Animated.View>

            {/* Login method toggle */}
            <Animated.View 
              entering={SlideInRight.delay(300).duration(600)}
              style={styles.loginMethodContainer}
            >
              <TouchableOpacity
                style={[
                  styles.loginMethodButton, 
                  loginMethod === 'email' && styles.loginMethodButtonActive
                ]}
                onPress={toggleLoginMethod}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.loginMethodText,
                  loginMethod === 'email' && styles.loginMethodTextActive
                ]}>
                  Email
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[
                  styles.loginMethodButton, 
                  loginMethod === 'phone' && styles.loginMethodButtonActive
                ]}
                onPress={toggleLoginMethod}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.loginMethodText,
                  loginMethod === 'phone' && styles.loginMethodTextActive
                ]}>
                  Phone
                </Text>
              </TouchableOpacity>
            </Animated.View>

            {/* Main form content */}
            <Animated.View
              entering={FadeInDown.delay(400).duration(600).springify()}
              style={styles.content}
            >
              <Text style={styles.title}>Welcome Back</Text>
              <Text style={styles.subtitle}>Log in to continue your journey</Text>

              {/* Email/Phone input */}
              <Animatable.View 
                animation={emailFocused ? 'pulse' : undefined}
                duration={300}
                style={[styles.inputContainer, emailFocused && styles.inputContainerFocused]}
              >
                {loginMethod === 'email' ? (
                  <Mail size={22} color={emailFocused ? theme.colors.primary : theme.colors.gray[400]} style={styles.inputIcon} />
                ) : (
                  <Smartphone size={22} color={emailFocused ? theme.colors.primary : theme.colors.gray[400]} style={styles.inputIcon} />
                )}
                <TextInput
                  style={styles.input}
                  placeholder={loginMethod === 'email' ? "Email address" : "Phone number"}
                  placeholderTextColor={theme.colors.gray[400]}
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize="none"
                  keyboardType={loginMethod === 'email' ? 'email-address' : 'phone-pad'}
                  onFocus={() => setEmailFocused(true)}
                  onBlur={() => setEmailFocused(false)}
                  returnKeyType="next"
                  onSubmitEditing={handleEmailSubmit}
                />
              </Animatable.View>

              {/* Password input */}
              <Animatable.View 
                animation={passwordFocused ? 'pulse' : undefined}
                duration={300}
                style={[styles.inputContainer, passwordFocused && styles.inputContainerFocused]}
              >
                <Lock size={22} color={passwordFocused ? theme.colors.primary : theme.colors.gray[400]} style={styles.inputIcon} />
                <TextInput
                  ref={passwordInputRef}
                  style={styles.passwordInput}
                  placeholder="Password"
                  placeholderTextColor={theme.colors.gray[400]}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  onFocus={() => setPasswordFocused(true)}
                  onBlur={() => setPasswordFocused(false)}
                  returnKeyType="go"
                  onSubmitEditing={handleLogin}
                />
                <TouchableOpacity
                  style={styles.eyeButton}
                  onPress={() => setShowPassword(!showPassword)}
                  activeOpacity={0.7}
                >
                  {showPassword ? (
                    <EyeOff size={22} color={passwordFocused ? theme.colors.primary : theme.colors.gray[400]} />
                  ) : (
                    <Eye size={22} color={passwordFocused ? theme.colors.primary : theme.colors.gray[400]} />
                  )}
                </TouchableOpacity>
              </Animatable.View>

              {/* Forgot password */}
              <TouchableOpacity
                style={styles.forgotPassword}
                onPress={navigateToForgotPassword}
                activeOpacity={0.7}
              >
                <Text style={styles.forgotPasswordText}>Forgot password?</Text>
                <ChevronRight size={18} color={theme.colors.primary} />
              </TouchableOpacity>

              {/* Login button */}
              <Button
                title={isLoading ? "Logging in..." : "Log in"}
                onPress={handleLogin}
                size="large"
                fullWidth
                style={styles.loginButton}
                disabled={isLoading}
                loading={isLoading}
              />


              {/* Sign up link */}
              <View style={styles.registerContainer}>
                <Text style={styles.registerText}>Don't have an account?</Text>
                <TouchableOpacity onPress={navigateToRegister} activeOpacity={0.7}>
                  <Text style={styles.registerLink}> Sign up</Text>
                </TouchableOpacity>
              </View>
            </Animated.View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  backgroundCircle1: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: 'rgba(142, 158, 252, 0.1)',
    top: -100,
    left: -100,
  },
  backgroundCircle2: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(78, 84, 200, 0.1)',
    top: 50,
    right: -50,
  },
  header: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
    alignItems: 'flex-end',
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: height * 0.02,
    marginBottom: height * 0.03,
  },
  lottie: {
    width: width * 0.7,
    height: height * 0.25,
  },
  loginMethodContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginHorizontal: theme.spacing.lg,
    backgroundColor: theme.colors.gray[100],
    borderRadius: theme.borderRadius.lg,
    padding: 5,
    marginBottom: theme.spacing.xl,
  },
  loginMethodButton: {
    flex: 1,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
  },
  loginMethodButtonActive: {
    backgroundColor: theme.colors.white,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  loginMethodText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: theme.fontSize.md,
    color: theme.colors.gray[500],
  },
  loginMethodTextActive: {
    color: theme.colors.primary,
  },
  content: {
    paddingHorizontal: theme.spacing.lg,
  },
  title: {
    fontFamily: 'Poppins-Bold',
    fontSize: 36,
    color: theme.colors.gray[900],
    marginBottom: theme.spacing.xs,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: theme.fontSize.md,
    color: theme.colors.gray[500],
    marginBottom: theme.spacing.xl,
    textAlign: 'center',
    lineHeight: 24,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.lg,
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.gray[200],
    height: 60,
    shadowColor: theme.colors.gray[300],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  inputContainerFocused: {
    borderColor: theme.colors.primary,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
    transform: [{ scale: 1.005 }],
  },
  inputIcon: {
    marginRight: theme.spacing.sm,
  },
  input: {
    flex: 1,
    height: '100%',
    fontFamily: 'Inter-Medium',
    fontSize: theme.fontSize.md,
    color: theme.colors.gray[800],
    paddingVertical: 0,
  },
  passwordInput: {
    flex: 1,
    height: '100%',
    fontFamily: 'Inter-Medium',
    fontSize: theme.fontSize.md,
    color: theme.colors.gray[800],
    paddingRight: theme.spacing.md,
    paddingVertical: 0,
  },
  eyeButton: {
    padding: theme.spacing.sm,
    marginLeft: theme.spacing.xs,
  },
  forgotPassword: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginBottom: theme.spacing.xl,
  },
  forgotPasswordText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: theme.fontSize.sm,
    color: theme.colors.primary,
    marginRight: 4,
  },
  loginButton: {
    marginBottom: theme.spacing.lg,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 5,
  },

  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: theme.spacing.xl,
  },
  registerText: {
    fontFamily: 'Inter-Regular',
    fontSize: theme.fontSize.md,
    color: theme.colors.gray[600],
  },
  registerLink: {
    fontFamily: 'Inter-SemiBold',
    fontSize: theme.fontSize.md,
    color: theme.colors.primary,
  },
});