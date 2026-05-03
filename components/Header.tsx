import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, TouchableOpacity, useWindowDimensions } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useRouter } from 'expo-router';

interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  const [menuVisible, setMenuVisible] = useState(false);
  const router = useRouter();
  const { height } = useWindowDimensions();

  const handleNavigate = (path: any) => {
    setMenuVisible(false);
    router.push(path);
  };

  return (
    <View style={styles.container}>
      {/* Top Header Bar */}
      <View style={styles.headerContainer}>
        <Pressable 
          style={styles.iconButton} 
          onPress={() => setMenuVisible(!menuVisible)}
          hitSlop={15}
        >
          <FontAwesome name={menuVisible ? "times" : "bars"} size={22} color="#ffffff" />
        </Pressable>
        <Text style={styles.title}>{title}</Text>
        <Pressable style={styles.iconButton} hitSlop={15}>
          <FontAwesome name="bell-o" size={22} color="#ffffff" />
        </Pressable>
      </View>

      {/* Flyout Menu Container (Visible inside the component bounds) */}
      {menuVisible && (
        <View style={[styles.dropdownOverlay, { height: height }]}>
          {/* Touch-to-close background */}
          <TouchableOpacity 
            activeOpacity={1} 
            style={styles.dropdownBackground} 
            onPress={() => setMenuVisible(false)} 
          />
          
          {/* Menu Options Panel */}
          <View style={styles.dropdownMenu}>
            <TouchableOpacity style={styles.menuItem} onPress={() => handleNavigate('/')}>
              <View style={styles.iconBox}>
                <FontAwesome name="home" size={20} color="#4b83f2" />
              </View>
              <Text style={styles.menuText}>Home</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem} onPress={() => handleNavigate('/about')}>
              <View style={styles.iconBox}>
                <FontAwesome name="info-circle" size={20} color="#10b981" />
              </View>
              <Text style={styles.menuText}>About Platform</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem} onPress={() => handleNavigate('/login')}>
              <View style={styles.iconBox}>
                <FontAwesome name="sign-in" size={20} color="#f59e0b" />
              </View>
              <Text style={styles.menuText}>Login Directory</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem} onPress={() => handleNavigate('/register')}>
              <View style={styles.iconBox}>
                <FontAwesome name="user-plus" size={18} color="#ef4444" />
              </View>
              <Text style={styles.menuText}>Register Account</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    zIndex: 100, // High z-index to stay above the tabs body
  },
  headerContainer: {
    height: 64, // Slightly taller company-standard header
    backgroundColor: '#1e3a8a',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    zIndex: 101, // Ensures header stays above the dropdown overlay
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  title: {
    color: '#f8fafc',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  iconButton: {
    padding: 5,
    width: 40,
    alignItems: 'center',
  },
  dropdownOverlay: {
    position: 'absolute',
    top: 64,
    left: 0,
    right: 0,
    zIndex: 100,
  },
  dropdownBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 23, 42, 0.65)', // Elegant dimming overlay
  },
  dropdownMenu: {
    backgroundColor: '#ffffff',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    paddingTop: 10,
    paddingBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  menuText: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '600',
  }
});