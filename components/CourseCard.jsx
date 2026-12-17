import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function CourseCard({ course, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.topRow}>
        <Text style={styles.name}>{course.name}</Text>
        <View style={styles.dayBadge}>
          <Text style={styles.dayText}>{course.day}</Text>
        </View>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.infoText}>Saat: {course.time}</Text>
        <Text style={styles.infoText}>Sınıf: {course.room}</Text>
      </View>

      <Text style={styles.link}>Ders detayını gör →</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  name: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  dayBadge: {
    backgroundColor: '#F3E8FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  dayText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6D28D9',
  },
  infoRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#4B5563',
  },
  link: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6D28D9',
  },
});