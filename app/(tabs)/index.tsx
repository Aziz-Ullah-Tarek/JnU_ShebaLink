import { StyleSheet, ScrollView, TouchableOpacity, Pressable } from 'react-native';
import { Text, View } from '@/components/Themed';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { SERVICE_CATEGORIES } from '@/data/demoData';
import { Link } from 'expo-router';

export default function TabOneScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      
      {/* Welcome Card */}
      <View style={styles.welcomeCard}>
        <Text style={styles.welcomeTitle}>Welcome to JnU ShebaLink</Text>
        <Text style={styles.welcomeSubtitle}>Your campus, right in your pocket. Dedicated services for students, teachers, staff, and nearby residents.</Text>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionsContainer}>
        <Link href="/login" asChild>
          <TouchableOpacity style={styles.primaryButton} activeOpacity={0.8}>
            <FontAwesome name="sign-in" size={20} color="#ffffff" style={styles.btnIcon} />
            <Text style={styles.primaryButtonText}>Login to Dashboard</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/register" asChild>
          <TouchableOpacity style={styles.secondaryButton} activeOpacity={0.8}>
            <FontAwesome name="user-plus" size={18} color="#4b83f2" style={styles.btnIcon} />
            <Text style={styles.secondaryButtonText}>Register as New User</Text>
          </TouchableOpacity>
        </Link>
      </View>

      {/* Quick Links Section */}
      <View style={styles.quickLinksSection}>
        <Text style={styles.quickLinksTitle}>Available Services</Text>
        
        <View style={styles.grid}>
          {SERVICE_CATEGORIES.map((service) => (
            <Link href={service.route as any} asChild key={service.id}>
              <Pressable style={styles.gridItem}>
                <FontAwesome name={service.icon as any} size={32} color={service.color} style={styles.gridIcon} />
                <Text style={styles.gridText}>{service.title}</Text>
              </Pressable>
            </Link>
          ))}
        </View>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6', // Light gray background to match the reference app body
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  welcomeCard: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 24,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: '#6b7280',
  },
  actionsContainer: {
    marginBottom: 30,
    backgroundColor: 'transparent',
  },
  primaryButton: {
    backgroundColor: '#4b83f2',
    borderRadius: 10,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: '#f8fafc',
    borderRadius: 10,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  secondaryButtonText: {
    color: '#4b83f2',
    fontSize: 16,
    fontWeight: '600',
  },
  btnIcon: {
    marginRight: 10,
  },
  quickLinksSection: {
    backgroundColor: 'transparent',
  },
  quickLinksTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 15,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    backgroundColor: 'transparent',
  },
  gridItem: {
    backgroundColor: '#ffffff',
    width: '48%',
    aspectRatio: 1.1,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  gridIcon: {
    marginBottom: 10,
  },
  gridText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#4b5563',
  },
});
