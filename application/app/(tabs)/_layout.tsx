import { Tabs } from 'expo-router';
import { Platform, View, StyleSheet, Text, Dimensions } from 'react-native';
import { Home, Search, MessageSquare, User, Plus } from 'lucide-react-native';
import { theme } from '@/constants/theme';
import { BlurView } from 'expo-blur';
import { useApp } from '@/context/AppContext';
import { Pressable, Animated, Easing } from 'react-native';
import React, { useRef, useState } from 'react';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');
const TAB_BAR_WIDTH = width;
const TAB_WIDTH = TAB_BAR_WIDTH / 5;

export default function TabLayout() {
  const animatedValue = useRef(new Animated.Value(0)).current;
  
  const translateX = animatedValue.interpolate({
    inputRange: [0, 1, 2, 3, 4],
    outputRange: [0, TAB_WIDTH, TAB_WIDTH * 2, TAB_WIDTH * 3, TAB_WIDTH * 4]
  });

  return (
    <View style={styles.container}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
          tabBarActiveTintColor: theme.colors.primary,
          tabBarInactiveTintColor: theme.colors.gray[400],
          
          
          tabBarHideOnKeyboard: true,
          tabBarBackground: () => (
            <LinearGradient
              colors={['rgba(255,255,255,0.9)', 'rgba(255,255,255,0.95)']}
              style={styles.background}
            />
          ),
        }}
        
        tabBar={({ state, navigation }) => (
          <View style={styles.tabBarContainer}>
            <Animated.View style={[styles.activeTabIndicator, { 
              transform: [{ translateX }],
              width: TAB_WIDTH - 40,
            }]} />
            {state.routes.map((route, index) => {
              const isFocused = state.index === index;
              const onPress = () => {
                const event = navigation.emit({
                  type: 'tabPress',
                  target: route.key,
                  canPreventDefault: true,
                });

                if (!isFocused && !event.defaultPrevented) {
                  Animated.spring(animatedValue, {
                    toValue: index,
                    useNativeDriver: true,
                  }).start();
                  navigation.navigate(route.name);
                }
              };

              return (
                <Pressable
                  key={route.key}
                  onPress={onPress}
                  style={styles.tabButton}
                >
                  {route.name === 'post' ? (
                    <PostButton />
                  ) : (
                    <TabIcon 
                      route={route.name} 
                      isFocused={isFocused} 
                      index={index}
                    />
                  )}
                </Pressable>
              );
            })}
          </View>
        )}
      >
        <Tabs.Screen name="index" />
        <Tabs.Screen name="search" />
        <Tabs.Screen name="post" />
        <Tabs.Screen name="messages" />
        <Tabs.Screen name="profile" />
      </Tabs>
    </View>
  );
}

function TabIcon({ route, isFocused, index }: { route: string; isFocused: boolean; index: number }) {
  const { conversations } = useApp();
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  React.useEffect(() => {
    if (isFocused) {
      Animated.sequence([
        Animated.timing(scale, {
          toValue: 1.2,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isFocused]);

  const getIcon = () => {
    const color = isFocused ? theme.colors.primary : theme.colors.gray[400];
    const size = 24;
    
    switch(route) {
      case 'index': return <Home size={size} color={color} />;
      case 'search': return <Search size={size} color={color} />;
      case 'messages': 
        return (
          <View>
            <MessageSquare size={size} color={color} />
            {conversations.filter(conv => conv.unread_count > 0).length > 0 && (
              <Animated.View style={[styles.badge, { 
                transform: [{ scale }],
                opacity,
              }]}>
                <Text style={styles.badgeText}>
                  {conversations.filter(conv => conv.unread_count > 0).length}
                </Text>
              </Animated.View>
            )}
          </View>
        );
      case 'profile': return <User size={size} color={color} />;
      default: return null;
    }
  };

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      {getIcon()}
    </Animated.View>
  );
}

function PostButton() {
  const router = useRouter();
  const rotation = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;
  const [isPressed, setIsPressed] = useState(false);

  const handlePress = () => {
    Animated.parallel([
      Animated.timing(rotation, {
        toValue: 1,
        duration: 300,
        easing: Easing.elastic(1),
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 0.9,
        useNativeDriver: true,
      }),
    ]).start(() => {
      rotation.setValue(0);
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
      }).start();
      router.push('/post');
    });
  };

  const spinInterpolate = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Pressable 
      onPress={handlePress}
      onPressIn={() => setIsPressed(true)}
      onPressOut={() => setIsPressed(false)}
    >
      <Animated.View style={[
        styles.postButton, 
        { 
          transform: [
            { rotate: spinInterpolate },
            { scale }
          ],
          shadowOpacity: isPressed ? 0.5 : 0.2,
        }
      ]}>
        <LinearGradient
          colors={[theme.colors.primary, theme.colors.secondary]}
          style={styles.postButtonGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Plus size={24} color="white" />
        </LinearGradient>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.gray[50],
  },
  sceneContainer: {
    backgroundColor: 'transparent',
  },
  tabBarContainer: {
    flexDirection: 'row',
    height: Platform.OS === 'ios' ? 85 : 70,
    paddingBottom: Platform.OS === 'ios' ? 25 : 10,
    backgroundColor: 'transparent',
    position: 'relative',
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    borderTopWidth: 1,
    borderTopColor: theme.colors.gray[100],
  },
  activeTabIndicator: {
    position: 'absolute',
    height: 3,
    backgroundColor: theme.colors.primary,
    top: 0,
    left: 20,
    borderRadius: 3,
  },
  tabButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
  },
  postButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 5,
    marginTop: -30,
  },
  postButtonGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
    position: 'absolute',
    top: -6,
    right: -10,
    backgroundColor: theme.colors.error,
    borderRadius: 9,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
}); 