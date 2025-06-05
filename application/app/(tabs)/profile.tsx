import React, { useState, useEffect } from 'react';
import { Modal, Platform } from 'react-native';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { theme } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { LogOut, Heart, Settings, Star, ShoppingBag, CircleHelp as HelpCircle, MessageSquare, ChevronRight, Shield, CreditCard } from 'lucide-react-native';
import Animated, { FadeIn, FadeInDown, FadeInUp, ZoomIn, ZoomOut } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { MotiView } from 'moti';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

const { width } = Dimensions.get('window');

export default function ProfileScreen() {
  const { userProducts, isAuthenticated, profile, logout, conversations } = useApp();
  const router = useRouter();
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);
  const unreadConversations = conversations.filter(conv => conv.unread_count > 0).length;

  useEffect(() => {

    if (isAuthenticated) {


    }
  }, [isAuthenticated]);

  const handleLogout = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setLogoutModalVisible(false);
    logout();
  };

  const confirmLogout = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setLogoutModalVisible(true);
  };

  const navigateToLogin = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push('/auth/login');
  };

  if (!isAuthenticated) {
    return (
      <SafeAreaView style={styles.container1} edges={['top']}>
        <LinearGradient
          colors={['#0f0c29', '#302b63', '#24243e']}
          style={styles.backgroundGradient}
        >
          {/* Animated background elements */}
          <Animated.View
            entering={FadeIn.duration(1000)}
            style={styles.backgroundCircles}
          >
            <MotiView
              from={{ opacity: 0.1, scale: 0.8 }}
              animate={{ opacity: 0.2, scale: 1 }}
              transition={{
                type: 'timing',
                duration: 3000,
                loop: true,
                repeatReverse: true,
              }}
              style={[styles.circle, styles.circleLarge]}
            />
            <MotiView
              from={{ opacity: 0.15, scale: 0.9 }}
              animate={{ opacity: 0.25, scale: 1.1 }}
              transition={{
                type: 'timing',
                duration: 4000,
                loop: true,
                repeatReverse: true,
                delay: 1000,
              }}
              style={[styles.circle, styles.circleMedium]}
            />
          </Animated.View>

          {/* Main content */}
          <Animated.View
            entering={FadeInUp.duration(800).delay(200)}
            style={styles.contentContainer}
          >
            <BlurView intensity={30} tint="dark" style={styles.authCard}>
              <Animated.View
                entering={FadeInDown.duration(600).delay(400)}
                style={styles.logoContainer}
              >
                <LinearGradient
                  colors={['#8A2BE2', '#00BFFF']}
                  style={styles.logoGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Image
                    source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' }}
                    style={styles.logoImage}
                  />
                </LinearGradient>
              </Animated.View>

              <Animated.Text
                entering={FadeInDown.duration(600).delay(600)}
                style={styles.authTitle}
              >
                Welcome to Marketplace
              </Animated.Text>

              <Animated.Text
                entering={FadeInDown.duration(600).delay(700)}
                style={styles.authSubtitle}
              >
                Buy, sell, and discover amazing items around you
              </Animated.Text>

              <Animated.View
                entering={FadeInDown.duration(600).delay(900)}
                style={styles.buttonContainer}
              >
                <TouchableOpacity
                  onPress={navigateToLogin}
                  activeOpacity={0.8}
                  style={styles.primaryButton}
                >
                  <LinearGradient
                    colors={['#8A2BE2', '#00BFFF']}
                    style={styles.buttonGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <Text style={styles.primaryButtonText}>Get Started</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </Animated.View>

              <Animated.View
                entering={FadeInDown.duration(600).delay(1000)}
                style={styles.footerContainer}
              >
                <Text style={styles.footerText}>Already have an account?</Text>
                <TouchableOpacity onPress={navigateToLogin} activeOpacity={0.7}>
                  <Text style={styles.footerLink}>Sign In</Text>
                </TouchableOpacity>
              </Animated.View>
            </BlurView>
          </Animated.View>
        </LinearGradient>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header with animated background */}
        <Animated.View
          style={styles.headerBackground}
          entering={FadeIn.duration(600)}
        />

        <View style={styles.header}>
          <Text style={styles.title}>Profile</Text>
          <TouchableOpacity
            style={styles.settingsButton}
            onPress={() => router.push('/profiles/settings')}
            activeOpacity={0.7}
          >
            <Settings size={24} color={theme.colors.white} />
          </TouchableOpacity>
        </View>

        {/* Profile Card */}
        <Animated.View
          style={styles.profileCard}
          entering={ZoomIn.duration(500).springify()}
        >
          <View style={styles.profileSection}>
            <LinearGradient
              colors={['#6E45E2', '#88D3CE']}
              style={styles.avatarContainer}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Image
                source={{ uri: profile?.profile_picture || 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' }}
                style={styles.avatar}
                contentFit="cover"
              />
            </LinearGradient>

            <View style={styles.profileInfo}>
              <Text style={styles.userName}>{profile?.fullname || "Unknown"}</Text>
              <Text style={styles.memberSince}>
                Member since {profile?.date_joined ? new Date(profile.date_joined).getFullYear() : 'None'}
              </Text>
              <View style={styles.ratingContainer}>
                <View style={styles.ratingBadge}>
                  <Star size={14} color={theme.colors.white} fill={theme.colors.white} />
                  <Text style={styles.ratingText}>{profile?.rating || '0.0'}</Text>
                </View>

              </View>
            </View>
          </View>

          {/* Stats with animated appearance */}
          <Animated.View
            style={styles.statsSection}
            entering={FadeIn.delay(200)}
          >
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{userProducts.filter((p) => p.sold === false).length || 0}</Text>
              <Text style={styles.statLabel}>Listed</Text>
            </View>

            <View style={styles.statItem}>
              <Text style={styles.statValue}>{userProducts.filter((p) => p.sold === true).length}</Text>
              <Text style={styles.statLabel}>Sold</Text>
            </View>

            <View style={styles.statItem}>
              <Text style={styles.statValue}>{(profile?.rating) / 5 * 100}%</Text>
              <Text style={styles.statLabel}>Rating</Text>
            </View>
          </Animated.View>
        </Animated.View>    
        {/* Menu Section */}
        <Animated.View
          style={styles.menuSection}
          entering={FadeIn.delay(400)}
        >
          <Text style={styles.sectionTitle}>My Account</Text>

          <TouchableOpacity
            style={styles.menuItem}
            activeOpacity={0.7}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push('/profiles/listings');
            }}
          >
            <View style={styles.menuIcon}>
              <ShoppingBag size={20} color={theme.colors.primary} />
            </View>
            <Text style={styles.menuText}>My Listings</Text>
            <ChevronRight size={20} color={theme.colors.gray[400]} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            activeOpacity={0.7}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push('/profiles/favorites');
            }}
          >
            <View style={styles.menuIcon}>
              <Heart size={20} color={theme.colors.primary} />
            </View>
            <Text style={styles.menuText}>Favorites</Text>
            <ChevronRight size={20} color={theme.colors.gray[400]} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            activeOpacity={0.7}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push({ pathname: '/messages', params: { from: 'profile' } })
            }}
          >
            <View style={styles.menuIcon}>
              <MessageSquare size={20} color={theme.colors.primary} />
            </View>
            <Text style={styles.menuText}>Messages</Text>
            {unreadConversations > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{unreadConversations}</Text>
              </View>
            )}
            <ChevronRight size={20} color={theme.colors.gray[400]} />
          </TouchableOpacity>
        </Animated.View>

        {/* Second Menu Section */}
        <Animated.View
          style={[styles.menuSection, { marginTop: 16 }]}
          entering={FadeIn.delay(600)}
        >
          <Text style={styles.sectionTitle}>Support</Text>

          <TouchableOpacity
            style={styles.menuItem}
            activeOpacity={0.7}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push('/profiles/help');
            }}
          >
            <View style={styles.menuIcon}>
              <HelpCircle size={20} color={theme.colors.primary} />
            </View>
            <Text style={styles.menuText}>Help Center</Text>
            <ChevronRight size={20} color={theme.colors.gray[400]} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            activeOpacity={0.7}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push('/profiles/payments');
            }}
          >
            <View style={styles.menuIcon}>
              <CreditCard size={20} color={theme.colors.primary} />
            </View>
            <Text style={styles.menuText}>Payments</Text>
            <ChevronRight size={20} color={theme.colors.gray[400]} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            activeOpacity={0.7}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push('/auth/security');
            }}
          >
            <View style={styles.menuIcon}>
              <Shield size={20} color={theme.colors.primary} />
            </View>
            <Text style={styles.menuText}>Security</Text>
            <ChevronRight size={20} color={theme.colors.gray[400]} />
          </TouchableOpacity>
        </Animated.View>

        {/* Logout Button */}
        <Animated.View
          entering={FadeIn.delay(800)}
          style={styles.logoutContainer}
        >
          <TouchableOpacity
            style={styles.logoutButton}
            onPress={confirmLogout}
            activeOpacity={0.7}
          >
            <LogOut size={18} color={theme.colors.error} />
            <Text style={styles.logoutButtonText}>Log out</Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>

      {/* Logout Confirmation Modal */}
      <Modal
        visible={logoutModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setLogoutModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <Animated.View
            style={styles.modalContainer}
            entering={ZoomIn.springify().damping(15)}
            exiting={ZoomOut}
          >
            <View style={styles.modalHeader}>
              <View style={styles.modalIconContainer}>
                <LogOut size={24} color={theme.colors.error} />
              </View>
              <Text style={styles.modalTitle}>Log Out?</Text>
            </View>

            <Text style={styles.modalMessage}>
              Are you sure you want to log out? You'll need to sign in again to access your account.
            </Text>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  setLogoutModalVisible(false);
                }}
                activeOpacity={0.7}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalButton, styles.confirmButton]}
                onPress={handleLogout}
                activeOpacity={0.7}
              >
                <Text style={styles.confirmButtonText}>Log Out</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.light,
  },
  container1: {
    flex: 1,
    backgroundColor: '#000',
  },
  backgroundGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backgroundCircles: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  circle: {
    position: 'absolute',
    borderRadius: 1000,
    backgroundColor: '#8A2BE2',
  },
  circleLarge: {
    width: width * 1.5,
    height: width * 1.5,
    opacity: 0.1,
  },
  circleMedium: {
    width: width * 1.2,
    height: width * 1.2,
    opacity: 0.15,
  },
  contentContainer: {
    width: '90%',
    maxWidth: 400,
    padding: 20,
  },
  authCard: {
    borderRadius: 25,
    overflow: 'hidden',
    padding: 30,
    backgroundColor: 'rgba(15, 12, 41, 0.5)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
      },
      android: {
        elevation: 15,
      },
    }),
  },
  logoContainer: {
    alignSelf: 'center',
    width: 100,
    height: 100,
    borderRadius: 25,
    overflow: 'hidden',
    marginBottom: 30,
    ...Platform.select({
      ios: {
        shadowColor: '#8A2BE2',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.5,
        shadowRadius: 10,
      },
      android: {
        elevation: 10,
      },
    }),
  },
  logoGradient: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoImage: {
    width: '60%',
    height: '60%',
  },
  authTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFF',
    textAlign: 'center',
    marginBottom: 10,
    fontFamily: 'Inter_700Bold',
  },
  authSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    marginBottom: 40,
    fontFamily: 'Inter_400Regular',
    lineHeight: 24,
  },
  buttonContainer: {
    marginBottom: 25,
  },
  primaryButton: {
    borderRadius: 15,
    overflow: 'hidden',
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonGradient: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
    fontFamily: 'Inter_600SemiBold',
  },
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 14,
    marginRight: 5,
    fontFamily: 'Inter_400Regular',
  },
  footerLink: {
    color: '#8A2BE2',
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'Inter_600SemiBold',
  },

  scrollContent: {
    paddingBottom: 40,
  },
  headerBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 200,
    backgroundColor: theme.colors.primary,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.xl,
    zIndex: 1,
  },
  title: {
    fontFamily: 'Poppins-Bold',
    fontSize: 28,
    color: theme.colors.white,
    letterSpacing: 0.5,
  },
  settingsButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: 10,
    borderRadius: 20,
  },
  profileCard: {
    backgroundColor: theme.colors.white,
    borderRadius: 20,
    marginHorizontal: theme.spacing.lg,
    marginTop: 10,
    padding: theme.spacing.lg,
    ...theme.shadow.large,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: theme.spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
    ...theme.shadow.small,
  },
  avatar: {
    width: 74,
    height: 74,
    borderRadius: 37,
    borderWidth: 2,
    borderColor: theme.colors.white,
  },
  profileInfo: {
    flex: 1,
  },
  userName: {
    fontFamily: 'Poppins-Bold',
    fontSize: 22,
    color: theme.colors.black,
    marginBottom: 4,
  },

  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  ratingText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: theme.colors.white,
    marginLeft: 4,
  },
  memberSince: {
    fontFamily: 'Inter-Regular',
    marginBottom: 15,
    fontSize: 12,
    color: theme.colors.gray[500],
  },
  statsSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: theme.spacing.lg,
    paddingHorizontal: theme.spacing.md,
  },
  statItem: {
    alignItems: 'center',
    padding: theme.spacing.sm,
  },
  statValue: {
    fontFamily: 'Poppins-Bold',
    fontSize: 20,
    color: theme.colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: theme.colors.gray[600],
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  menuSection: {
    backgroundColor: theme.colors.white,
    borderRadius: 20,
    marginHorizontal: theme.spacing.lg,
    marginTop: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    ...theme.shadow.small,
  },
  sectionTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: theme.colors.gray[700],
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    paddingBottom: theme.spacing.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray[100],
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(104, 66, 226, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  menuText: {
    flex: 1,
    fontFamily: 'Inter-Medium',
    fontSize: 15,
    color: theme.colors.gray[800],
  },
  badge: {
    backgroundColor: theme.colors.primary,
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  badgeText: {
    fontFamily: 'Inter-Bold',
    fontSize: 10,
    color: theme.colors.white,
  },
  logoutContainer: {
    marginTop: theme.spacing.xl,
    marginHorizontal: theme.spacing.lg,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.md,
    backgroundColor: 'rgba(255, 59, 48, 0.1)',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 59, 48, 0.2)',
  },
  logoutButtonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 15,
    color: theme.colors.error,
    marginLeft: theme.spacing.sm,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.lg,
  },
  modalContainer: {
    width: '85%',
    maxWidth: 340,
    backgroundColor: theme.colors.white,
    borderRadius: 24,
    overflow: 'hidden',
    ...theme.shadow.large,
    transform: [{ scale: 0.95 }], // Slightly scaled down for subtle effect
  },
  modalHeader: {
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
    alignItems: 'center',
  },
  modalTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 18,
    color: theme.colors.black,
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  modalIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 59, 48, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  modalMessage: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: theme.colors.gray[600],
    textAlign: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
    lineHeight: 22,
  },
  modalActions: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: theme.colors.gray[100],
  },
  modalButton: {
    flex: 1,
    paddingVertical: theme.spacing.md,
  },
  cancelButton: {
    borderRightWidth: 1,
    borderRightColor: theme.colors.gray[100],
  },
  cancelButtonText: {
    fontFamily: 'Inter-Medium',
    fontSize: 15,
    color: theme.colors.gray[700],
    textAlign: 'center',
  },
  confirmButton: {
    backgroundColor: theme.colors.white,
  },
  confirmButtonGradient: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmButtonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 15,
    color: theme.colors.error,
    textAlign: 'center',
  },
 
});