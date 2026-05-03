import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { Stack } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { TUTORS, TUITION_JOBS } from '@/data/demoData';

export default function HomeTutorScreen() {
  const [activeTab, setActiveTab] = useState<'tutors' | 'jobs'>('tutors');

  const renderTutorList = () => (
    <View style={styles.listContainer}>
      {TUTORS.map((tutor) => (
        <View key={tutor.id} style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{tutor.avatar}</Text>
            </View>
            <View style={styles.headerInfo}>
              <Text style={styles.name}>{tutor.name}</Text>
              <Text style={styles.department}>{tutor.department}</Text>
            </View>
            <View style={styles.ratingBadge}>
              <FontAwesome name="star" size={14} color="#f59e0b" />
              <Text style={styles.ratingText}>{tutor.rating}</Text>
            </View>
          </View>
          
          <View style={styles.detailsRow}>
            <View style={styles.detailItem}>
              <FontAwesome name="book" size={14} color="#6b7280" style={styles.detailIcon} />
              <Text style={styles.detailText}>{tutor.subject}</Text>
            </View>
            <View style={styles.detailItem}>
              <FontAwesome name="calendar" size={14} color="#6b7280" style={styles.detailIcon} />
              <Text style={styles.detailText}>{tutor.availableDays}</Text>
            </View>
          </View>

          <View style={styles.cardFooter}>
            <Text style={styles.rate}>{tutor.rate}</Text>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionButtonText}>Hire Tutor</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );

  const renderJobsList = () => (
    <View style={styles.listContainer}>
      {TUITION_JOBS.map((job) => (
        <View key={job.id} style={styles.card}>
          <View style={styles.jobHeader}>
            <Text style={styles.jobTitle}>{job.title}</Text>
            <View style={styles.jobBadge}>
              <Text style={styles.jobBadgeText}>New</Text>
            </View>
          </View>
          
          <View style={styles.detailsRow}>
            <View style={styles.detailItem}>
              <FontAwesome name="graduation-cap" size={14} color="#6b7280" style={styles.detailIcon} />
              <Text style={styles.detailText}>{job.classLevel}</Text>
            </View>
            <View style={styles.detailItem}>
              <FontAwesome name="map-marker" size={14} color="#ef4444" style={styles.detailIcon} />
              <Text style={styles.detailText}>{job.location}</Text>
            </View>
          </View>

          <View style={styles.detailsRow}>
            <View style={styles.detailItem}>
              <FontAwesome name="calendar" size={14} color="#6b7280" style={styles.detailIcon} />
              <Text style={styles.detailText}>{job.days}</Text>
            </View>
            <View style={styles.detailItem}>
              <FontAwesome name="user" size={14} color="#6b7280" style={styles.detailIcon} />
              <Text style={styles.detailText}>By: {job.postedBy}</Text>
            </View>
          </View>

          <View style={styles.cardFooter}>
            <Text style={styles.salary}>{job.salary} <Text style={styles.salaryDesc}>/month</Text></Text>
            <TouchableOpacity style={styles.actionButtonSecondary}>
              <Text style={styles.actionButtonTextSecondary}>Apply Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Home Tutor Demo' }} />
      
      {/* Top Tab Bar inside the screen */}
      <View style={styles.topTabs}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'tutors' && styles.activeTab]}
          onPress={() => setActiveTab('tutors')}
        >
          <Text style={[styles.tabText, activeTab === 'tutors' && styles.activeTabText]}>
            Find a Tutor
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'jobs' && styles.activeTab]}
          onPress={() => setActiveTab('jobs')}
        >
          <Text style={[styles.tabText, activeTab === 'jobs' && styles.activeTabText]}>
            Tuition Jobs
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.pageDescription}>
          {activeTab === 'tutors' 
            ? "Discover qualified tutors from JnU for your personal or family's educational needs."
            : "Browse available tuition opportunities posted by nearby residents and students."
          }
        </Text>
        
        {activeTab === 'tutors' ? renderTutorList() : renderJobsList()}
      </ScrollView>

      {/* Floating Action Button for Posting */}
      <TouchableOpacity style={styles.fab}>
        <FontAwesome name="plus" size={24} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  topTabs: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  tab: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#4b83f2',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6b7280',
  },
  activeTabText: {
    color: '#4b83f2',
  },
  scrollContent: {
    padding: 15,
    paddingBottom: 100, // Space for FAB
  },
  pageDescription: {
    fontSize: 14,
    color: '#4b5563',
    marginBottom: 15,
    paddingHorizontal: 5,
  },
  listContainer: {
    gap: 15,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#e0e7ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#4b83f2',
    fontWeight: 'bold',
    fontSize: 16,
  },
  headerInfo: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  department: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 2,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fffbeb',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  ratingText: {
    marginLeft: 4,
    fontWeight: '600',
    color: '#b45309',
    fontSize: 13,
  },
  detailsRow: {
    flexDirection: 'row',
    marginBottom: 10,
    flexWrap: 'wrap',
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '50%',
    marginBottom: 5,
  },
  detailIcon: {
    marginRight: 6,
    width: 14,
    textAlign: 'center',
  },
  detailText: {
    fontSize: 13,
    color: '#4b5563',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
  },
  rate: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4b83f2',
  },
  salary: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#10b981',
  },
  salaryDesc: {
    fontSize: 12,
    fontWeight: 'normal',
    color: '#6b7280',
  },
  actionButton: {
    backgroundColor: '#4b83f2',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 8,
  },
  actionButtonSecondary: {
    backgroundColor: '#10b981',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 8,
  },
  actionButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  actionButtonTextSecondary: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  jobTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    flex: 1,
    paddingRight: 10,
  },
  jobBadge: {
    backgroundColor: '#fee2e2',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  jobBadgeText: {
    color: '#ef4444',
    fontSize: 12,
    fontWeight: 'bold',
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#4b83f2',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
});