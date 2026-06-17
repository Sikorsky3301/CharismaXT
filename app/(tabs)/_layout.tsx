import React from 'react';
import { Tabs } from 'expo-router';
import { View, Text, Platform } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { FontFamily } from '../../constants/typography';
import { Radius } from '../../constants/layout';
import { useColors } from '../../context/ThemeContext';

function TabIcon({ icon, lib = 'ion', label, focused }: {
  icon: string; lib?: 'ion' | 'mci'; label: string; focused: boolean;
}) {
  const C = useColors();
  const I = lib === 'mci' ? MaterialCommunityIcons : Ionicons;
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center', gap: 3, paddingTop: 4, minWidth: 50 }}>
      <I name={icon as any} size={22} color={focused ? C.accent : C.textDim} />
      <Text style={{ fontFamily: FontFamily.medium, fontSize: 10, color: focused ? C.accent : C.textDim }} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

function CharismaTabIcon({ focused }: { focused: boolean }) {
  const C = useColors();
  const CIRCLE = 54;
  return (
    <View style={{ alignItems: 'center', gap: 4, marginTop: -(CIRCLE / 2 + 6) }}>
      <View style={{
        width: CIRCLE, height: CIRCLE, borderRadius: CIRCLE / 2,
        backgroundColor: C.accent,
        alignItems: 'center', justifyContent: 'center',
        shadowColor: C.accent,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: focused ? 0.65 : 0.4,
        shadowRadius: focused ? 18 : 10,
        elevation: focused ? 16 : 10,
      }}>
        <MaterialCommunityIcons name="lightning-bolt" size={26} color={C.background} />
      </View>
      <Text style={{ fontFamily: FontFamily.medium, fontSize: 10, color: focused ? C.accent : C.textDim }} numberOfLines={1}>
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
        options={{ tabBarIcon: ({ focused }) => <TabIcon icon="home" label="Home" focused={focused} /> }}
      />
      <Tabs.Screen
        name="workouts"
        options={{ tabBarIcon: ({ focused }) => <TabIcon icon="dumbbell" lib="mci" label="Train" focused={focused} /> }}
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
        options={{ tabBarIcon: ({ focused }) => <TabIcon icon="trending-up-outline" label="Stats" focused={focused} /> }}
      />
      <Tabs.Screen
        name="profile"
        options={{ tabBarIcon: ({ focused }) => <TabIcon icon="person-outline" label="Profile" focused={focused} /> }}
      />
      <Tabs.Screen name="schedule" options={{ href: null }} />
    </Tabs>
  );
}
