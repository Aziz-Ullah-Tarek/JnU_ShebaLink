import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';

export default function Footer({ state, descriptors, navigation }: BottomTabBarProps) {
  return (
    <View style={styles.footerContainer}>
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            // The `merge: true` option makes sure that the params inside the tab route are preserved
            navigation.navigate({ name: route.name, merge: true });
          }
        };

        // Determine icon based on route name
        let iconName = 'code';
        if (route.name === 'index') {
          iconName = 'home';
        }
        
        // Hide routes explicitly setting href to null (like 'two') if you prefer, 
        // though normally 'href: null' handles it in default tab bar.
        if (options.href === null) {
          return null;
        }

        return (
          <Pressable
            key={index}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            style={styles.tabItem}
          >
            <FontAwesome
              name={iconName as any}
              size={24}
              color={isFocused ? '#ffffff' : '#9ca3af'}
            />
            <Text style={[styles.tabLabel, { color: isFocused ? '#ffffff' : '#9ca3af' }]}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  footerContainer: {
    flexDirection: 'row',
    backgroundColor: '#111827',
    height: 65,
    paddingBottom: 10,
    paddingTop: 10,
    borderTopWidth: 0,
    elevation: 0, 
    shadowOpacity: 0,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 12,
    marginTop: 4,
  },
});