import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';
import { distanceKm, SCHOOL } from '../utils/distance';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route, navigation }: Props) {
  // Nhận dữ liệu từ HomeScreen
  const { homestay } = route.params;

  // Tính khoảng cách tới Trường (làm tròn 1 chữ số thập phân)
  const distance = distanceKm(SCHOOL, homestay).toFixed(1);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Khung tiêu đề */}
      <View style={styles.card}>
        <View style={styles.headerRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {homestay.name.charAt(0).toUpperCase()}
            </Text>
          </View>
          <View style={styles.headerInfo}>
            <Text style={styles.name}>{homestay.name}</Text>
            <Text style={styles.area}>{homestay.area}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <Text style={styles.price}>
          {homestay.price.toLocaleString('vi-VN')} đ / đêm
        </Text>
      </View>

      {/* Thông tin chi tiết */}
      <View style={styles.card}>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Khoảng cách tới Trường</Text>
          <Text style={styles.distance}>{distance} km</Text>
        </View>

        <View style={styles.divider} />

        <Text style={styles.label}>Mô tả</Text>
        <Text style={styles.desc}>{homestay.desc}</Text>
      </View>

      {/* Nút mở màn hình đặt phòng */}
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={() => navigation.navigate('Booking', { homestay })}
      >
        <Text style={styles.buttonText}>Đặt phòng</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: space.md,
    gap: space.md,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: space.md,
    borderWidth: 1,
    borderColor: '#e5e5ea',
    gap: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: colors.brand,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  headerInfo: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.ink,
  },
  area: {
    fontSize: 15,
    color: colors.mute,
  },
  divider: {
    height: 1,
    backgroundColor: '#e5e5ea',
  },
  price: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.brand,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.mute,
  },
  distance: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.ink,
  },
  desc: {
    fontSize: 16,
    color: colors.ink,
    lineHeight: 24,
  },
  button: {
    backgroundColor: colors.brand,
    borderRadius: radius.pill,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: space.sm,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});