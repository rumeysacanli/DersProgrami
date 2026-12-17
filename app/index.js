import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import CourseCard from '../components/CourseCard';
import { courses } from '../data/courses';

const DAYS = ['Tümü', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma'];

export default function CourseListScreen() {
  const [selectedDay, setSelectedDay] = useState('Tümü');

  const filteredCourses =
    selectedDay === 'Tümü'
      ? courses
      : courses.filter((item) => item.day === selectedDay);

  return (
    <View style={styles.container}>
      <View style={styles.filterContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {DAYS.map((day) => {
            const active = selectedDay === day;
            return (
              <Pressable
                key={day}
                style={[styles.filterChip, active && styles.filterChipActive]}
                onPress={() => setSelectedDay(day)}
              >
                <Text
                  style={[styles.filterText, active && styles.filterTextActive]}
                >
                  {day}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <FlatList
        data={filteredCourses}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <CourseCard
            course={item}
            onPress={() => router.push(`/ders/${item.id}`)}
          />
        )}
        ListFooterComponent={
          <Pressable
            style={styles.testButton}
            onPress={() => router.push('/ders/d999')}
          >
            <Text style={styles.testButtonText}>
              Hatalı Ders ID Testi (/ders/d999)
            </Text>
          </Pressable>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  filterContainer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginRight: 8,
  },
  filterChipActive: {
    backgroundColor: '#6D28D9',
    borderColor: '#6D28D9',
  },
  filterText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4B5563',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  listContent: {
    padding: 16,
  },
  testButton: {
    marginTop: 8,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  testButtonText: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
  },
});