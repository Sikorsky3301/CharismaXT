import React from 'react';
import { Tabs } from 'expo-router';
import { View, Text, Platform } from 'react-native';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { FontFamily } from '../../constants/typography';
import { useColors } from '../../context/ThemeContext';

function TabIcon({ icon, lib = 'ion', label, focused, activeColor }: {
  icon: string; lib?: 'ion' | 'mci'; label: string; focused: boolean; activeColor: string;
}) {
  const C = useColors();
  const I = lib === 'mci' ? MaterialCommunityIcons : Ionicons;
  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: withSpring(focused ? 1.2 : 1, { damping: 14, stiffness: 220 }) }],
  }));
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center', gap: 3, paddingTop: 4, minWidth: 50 }}>
      <Animated.View style={iconStyle}>
        <I name={icon as any} size={22} color={focused ? activeColor : C.textDim} />
      </Animated.View>
      <Text
        style={{ fontFamily: FontFamily.medium, fontSize: 10, color: focused ? activeColor : C.textDim }}
        numberOfLines={1}
      >
        {label}
      </Text>
    </View>
  );
}

function CharismaTabIcon({ focused }: { focused: boolean }) {
  const C = useColors();
  const CIRCLE = 54;
  const circleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: withSpring(focused ? 1.1 : 1, { damping: 12, stiffness: 180 }) }],
  }));
  return (
    <View style={{ alignItems: 'center', gap: 4, marginTop: -(CIRCLE / 2 + 6) }}>
      <Animated.View style={[{
        width: CIRCLE, height: CIRCLE, borderRadius: CIRCLE / 2,
        backgroundColor: C.vivid5,
        alignItems: 'center', justifyContent: 'center',
        shadowColor: C.vivid5,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: focused ? 0.65 : 0.4,
        shadowRadius: focused ? 18 : 10,
        elevation: focused ? 16 : 10,
      }, circleStyle]}>
        <MaterialCommunityIcons name="lightning-bolt" size={26} color={C.onVivid} />
      </Animated.View>
      <Text
        style={{ fontFamily: FontFamily.medium, fontSize: 10, color: focused ? C.vivid5 : C.textDim }}
        numberOfLines={1}
      >
        Charisma
      </Text>
    </View>
  );
}

export default function TabLayout() {
  const C = useColors();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          backgroundColor: C.cardBg,
          borderTopWidth: 1,
          borderTopColor: C.border,
          height: Platform.OS === 'ios' ? 88 : 68,
          paddingBottom: Platform.OS === 'ios' ? 24 : 4,
          paddingTop: 4,
          overflow: 'visible',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ tabBarIcon: ({ focused }) => <TabIcon icon="home" label="Home" focused={focused} activeColor={C.vivid6} /> }}
      />
      <Tabs.Screen
        name="workouts"
        options={{ tabBarIcon: ({ focused }) => <TabIcon icon="dumbbell" lib="mci" label="Train" focused={focused} activeColor={C.vivid2} /> }}
      />
      <Tabs.Screen
        name="charisma"
        options={{
          tabBarIcon: ({ focused }) => <CharismaTabIcon focused={focused} />,
          tabBarItemStyle: { overflow: 'visible', backgroundColor: 'transparent' },
        }}
      />
      <Tabs.Screen
        name="progress"
        options={{ tabBarIcon: ({ focused }) => <TabIcon icon="trending-up-outline" label="Stats" focused={focused} activeColor={C.vivid4} /> }}
      />
      <Tabs.Screen
        name="profile"
        options={{ tabBarIcon: ({ focused }) => <TabIcon icon="person-outline" label="Profile" focused={focused} activeColor={C.vivid3} /> }}
      />
      <Tabs.Screen name="schedule" options={{ href: null }} />
    </Tabs>
  );
}
