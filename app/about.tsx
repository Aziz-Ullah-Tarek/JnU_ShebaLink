import React from 'react';
import { StyleSheet, ScrollView, Image } from 'react-native';
import { Text, View } from '@/components/Themed';
import { Stack } from 'expo-router';

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Stack.Screen options={{ title: 'About' }} />
      
      <View style={styles.card}>
        <Text style={styles.title}>JnU ShebaLink</Text>
        <Text style={styles.version}>Version 1.0.0</Text>
        
        <View style={styles.divider} />
        
        <Text style={styles.paragraph}>
          JnU ShebaLink is a comprehensive campus-based service platform designed specifically for the Jagannath University (JnU) community. 
        </Text>
        
        <Text style={styles.paragraph}>
          Our mission is to connect Students, Teachers, Staff, and Nearby Residents with essential daily services, making campus life easier, safer, and more connected.
        </Text>

        <Text style={styles.sectionTitle}>Who We Serve</Text>
        <View style={styles.bulletList}>
          <Text style={styles.bullet}>• Students (For academic, residential & daily needs)</Text>
          <Text style={styles.bullet}>• Teachers & Faculty</Text>
          <Text style={styles.bullet}>• Campus Administrative Staff</Text>
          <Text style={styles.bullet}>• Nearby Residents</Text>
        </View>

        <Text style={styles.sectionTitle}>Key Services Included</Text>
        <View style={styles.bulletList}>
          <Text style={styles.bullet}>• Home Tutor Matching</Text>
          <Text style={styles.bullet}>• Printing & Photocopy Delivery</Text>
          <Text style={styles.bullet}>• Cleaning Services</Text>
          <Text style={styles.bullet}>• Event Photography</Text>
          <Text style={styles.bullet}>• Student Academic Panels</Text>
        </View>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6', 
  },
  contentContainer: {
    padding: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e3a8a',
    textAlign: 'center',
  },
  version: {
    fontSize: 14,
    color: '#9ca3af',
    textAlign: 'center',
    marginBottom: 20,
  },
  divider: {
    height: 1,
    backgroundColor: '#e5e7eb',
    marginVertical: 15,
  },
  paragraph: {
    fontSize: 16,
    color: '#4b5563',
    lineHeight: 24,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginTop: 10,
    marginBottom: 10,
  },
  bulletList: {
    marginBottom: 15,
  },
  bullet: {
    fontSize: 16,
    color: '#4b5563',
    lineHeight: 24,
    marginBottom: 5,
  }
});