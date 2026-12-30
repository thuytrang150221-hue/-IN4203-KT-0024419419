import { useState } from 'react';
import {
  Alert,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Booking'>;

// Phụ phí ăn sáng mỗi đêm (VND)
const BREAKFAST_FEE = 50000;

export default function BookingScreen({ route, navigation }: Props) {
  const { homestay } = route.params;

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [breakfast, setBreakfast] = useState(false);
  const [nights, setNights] = useState(1);
  const [nameError, setNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [showModal, setShowModal] = useState(false);

  // Phần 2: Tính tổng tiền theo số đêm và ăn sáng
  const roomTotal = homestay.price * nights;
  const breakfastTotal = breakfast ? BREAKFAST_FEE * nights : 0;
  const totalPrice = roomTotal + breakfastTotal;

  // Kiểm tra dữ liệu form
  function validate() {
    let valid = true;

    if (fullName.trim() === '') {
      setNameError('Vui lòng nhập họ tên.');
      valid = false;
    } else {
      setNameError('');
    }

    if (!/^0\d{9}$/.test(phone.trim())) {
      setPhoneError('Số điện thoại phải gồm 10 chữ số và bắt đầu bằng 0.');
      valid = false;
    } else {
      setPhoneError('');
    }

    return valid;
  }

  function handleSubmit() {
    if (validate()) {
      setShowModal(true);
    }
  }

  function goToExplore() {
    navigation.popTo('Home', { resetToExplore: Date.now() });
  }

  function handleConfirm() {
    setShowModal(false);
    if (Platform.OS === 'web') {
      globalThis.alert?.('Đặt phòng thành công!');
      goToExplore();
      return;
    }
    Alert.alert(
      'Thành công',
      'Đặt phòng thành công!',
      [{ text: 'OK', onPress: goToExplore }],
      { cancelable: false }
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      {/* Tóm tắt homestay đang đặt */}
      <View style={styles.card}>
        <Text style={styles.homestayName}>{homestay.name}</Text>
        <Text style={styles.homestayArea}>
          {homestay.area} • {homestay.price.toLocaleString('vi-VN')} đ / đêm
        </Text>
      </View>

      {/* Form đặt phòng */}
      <View style={styles.card}>
        <View style={styles.field}>
          <Text style={styles.label}>Họ tên</Text>
          <TextInput
            style={[styles.input, nameError ? styles.inputError : null]}
            placeholder="Nhập họ và tên"
            placeholderTextColor={colors.mute}
            value={fullName}
            onChangeText={(text) => {
              setFullName(text);
              if (nameError) setNameError('');
            }}
          />
          {nameError ? <Text style={styles.error}>{nameError}</Text> : null}
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Số điện thoại</Text>
          <TextInput
            style={[styles.input, phoneError ? styles.inputError : null]}
            placeholder="Ví dụ: 0912345678"
            placeholderTextColor={colors.mute}
            keyboardType="phone-pad"
            value={phone}
            onChangeText={(text) => {
              setPhone(text);
              if (phoneError) setPhoneError('');
            }}
          />
          {phoneError ? <Text style={styles.error}>{phoneError}</Text> : null}
        </View>

        <View style={styles.switchRow}>
          <Text style={styles.label}>Số đêm</Text>
          <View style={styles.stepper}>
            <Pressable
              style={[styles.stepBtn, nights <= 1 && styles.stepBtnDisabled]}
              disabled={nights <= 1}
              onPress={() => setNights((n) => Math.max(1, n - 1))}
            >
              <Text style={styles.stepText}>−</Text>
            </Pressable>
            <Text style={styles.nightValue}>{nights}</Text>
            <Pressable
              style={[styles.stepBtn, nights >= 30 && styles.stepBtnDisabled]}
              disabled={nights >= 30}
              onPress={() => setNights((n) => Math.min(30, n + 1))}
            >
              <Text style={styles.stepText}>+</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.switchRow}>
          <View>
            <Text style={styles.label}>Có ăn sáng</Text>
            <Text style={styles.subLabel}>
              +{BREAKFAST_FEE.toLocaleString('vi-VN')} đ / đêm
            </Text>
          </View>
          <Switch
            value={breakfast}
            onValueChange={setBreakfast}
            trackColor={{ false: '#d1d1d6', true: colors.brand }}
          />
        </View>
      </View>

      {/* Khung tạm tính tổng tiền (Phần 2) */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Tạm tính</Text>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Tiền phòng ({nights} đêm)</Text>
          <Text style={styles.summaryValue}>
            {roomTotal.toLocaleString('vi-VN')} đ
          </Text>
        </View>

        {breakfast && (
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Ăn sáng ({nights} đêm)</Text>
            <Text style={styles.summaryValue}>
              {breakfastTotal.toLocaleString('vi-VN')} đ
            </Text>
          </View>
        )}

        <View style={styles.divider} />

        <View style={styles.summaryRow}>
          <Text style={styles.totalLabel}>Tổng tiền</Text>
          <Text style={styles.totalValue}>
            {totalPrice.toLocaleString('vi-VN')} đ
          </Text>
        </View>
      </View>

      {/* Nút xác nhận */}
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={handleSubmit}
      >
        <Text style={styles.buttonText}>Xác nhận đặt phòng</Text>
      </Pressable>

      {/* Modal tóm tắt thông tin */}
      <Modal
        visible={showModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Xác nhận đặt phòng</Text>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Homestay</Text>
              <Text style={styles.summaryValue}>{homestay.name}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Giá</Text>
              <Text style={styles.summaryValue}>
                {homestay.price.toLocaleString('vi-VN')} đ / đêm
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Họ tên</Text>
              <Text style={styles.summaryValue}>{fullName.trim()}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Số điện thoại</Text>
              <Text style={styles.summaryValue}>{phone.trim()}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Số đêm</Text>
              <Text style={styles.summaryValue}>{nights} đêm</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Có ăn sáng</Text>
              <Text style={styles.summaryValue}>{breakfast ? 'Có' : 'Không'}</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.summaryRow}>
              <Text style={styles.totalLabel}>Tổng tiền</Text>
              <Text style={styles.totalValue}>
                {totalPrice.toLocaleString('vi-VN')} đ
              </Text>
            </View>

            <View style={styles.modalActions}>
              <Pressable
                style={[styles.modalBtn, styles.cancelBtn]}
                onPress={() => setShowModal(false)}
              >
                <Text style={styles.cancelText}>Huỷ</Text>
              </Pressable>
              <Pressable
                style={[styles.modalBtn, styles.confirmBtn]}
                onPress={handleConfirm}
              >
                <Text style={styles.confirmText}>Đồng ý</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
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
    gap: space.md,
  },
  homestayName: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.ink,
  },
  homestayArea: {
    fontSize: 15,
    color: colors.mute,
    marginTop: -8,
  },
  field: {
    gap: 6,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.ink,
  },
  input: {
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: '#d1d1d6',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.ink,
  },
  inputError: {
    borderColor: colors.accent,
  },
  error: {
    fontSize: 13,
    color: colors.accent,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  subLabel: {
    fontSize: 13,
    color: colors.mute,
    marginTop: 2,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stepBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: '#d1d1d6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepBtnDisabled: {
    opacity: 0.4,
  },
  stepText: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.ink,
    lineHeight: 22,
  },
  nightValue: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.ink,
    minWidth: 24,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.ink,
  },
  divider: {
    height: 1,
    backgroundColor: '#e5e5ea',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.ink,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.brand,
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
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'center',
    padding: space.lg,
  },
  modalCard: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: space.lg,
    gap: 12,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.ink,
    marginBottom: 4,
    textAlign: 'center',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  summaryLabel: {
    fontSize: 15,
    color: colors.mute,
  },
  summaryValue: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.ink,
    flexShrink: 1,
    textAlign: 'right',
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: space.sm,
  },
  modalBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: radius.pill,
    alignItems: 'center',
  },
  cancelBtn: {
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: '#d1d1d6',
  },
  confirmBtn: {
    backgroundColor: colors.brand,
  },
  cancelText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.ink,
  },
  confirmText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#ffffff',
  },
});
