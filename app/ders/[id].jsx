import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { courses } from '../../data/courses';

export default function CourseDetailScreen() {
  const { id } = useLocalSearchParams();
  const course = courses.find((item) => item.id === id);

  if (!course) {
    return (
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.errorTitle}>Ders bulunamadı</Text>
          <Text style={styles.errorText}>
            "{id}" kodlu bir ders programda yer almıyor.
          </Text>
          <Pressable style={styles.button} onPress={() => router.back()}>
            <Text style={styles.buttonText}>Programa Dön</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.codeText}>Ders Kodu: {course.id.toUpperCase()}</Text>
        <Text style={styles.name}>{course.name}</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Gün:</Text>
          <Text style={styles.value}>{course.day}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Saat:</Text>
          <Text style={styles.value}>{course.time}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Sınıf:</Text>
          <Text style={styles.value}>{course.room}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Öğretim Elemanı:</Text>
          <Text style={styles.value}>{course.instructor}</Text>
        </View>

        <Pressable style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Listeye Dön</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    padding: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  codeText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6D28D9',
    marginBottom: 6,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    width: 130,
  },
  value: {
    fontSize: 14,
    color: '#111827',
    flex: 1,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#B91C1C',
    marginBottom: 8,
  },
  errorText: {
    fontSize: 15,
    color: '#4B5563',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#6D28D9',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 16,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});