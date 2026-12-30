import { useRef } from 'react';
import {
  Animated,
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { colors, radius, space } from '../theme';
import type { Homestay } from '../types';

interface HomestayCardProps {
  homestay: Homestay;
  isFavorite?: boolean;
  onPress?: () => void;
  onLongPress?: () => void;
  onDelete?: () => void;
}

const SWIPE_THRESHOLD = 100;

export default function HomestayCard({
  homestay,
  isFavorite = false,
  onPress,
  onLongPress,
  onDelete,
}: HomestayCardProps) {
  const translateX = useRef(new Animated.Value(0)).current;
  const onDeleteRef = useRef(onDelete);
  onDeleteRef.current = onDelete;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onMoveShouldSetPanResponder: (_, gesture) =>
        Boolean(onDeleteRef.current) &&
        Math.abs(gesture.dx) > 15 &&
        Math.abs(gesture.dx) > Math.abs(gesture.dy) * 1.5,
      onPanResponderMove: (_, gesture) => {
        translateX.setValue(gesture.dx);
      },
      onPanResponderRelease: (_, gesture) => {
        if (Math.abs(gesture.dx) > SWIPE_THRESHOLD) {
          const toValue = gesture.dx < 0 ? -420 : 420;
          Animated.timing(translateX, {
            toValue,
            duration: 180,
            useNativeDriver: true,
          }).start(() => onDeleteRef.current?.());
        } else {
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        }
      },
      onPanResponderTerminate: () => {
        Animated.spring(translateX, {
          toValue: 0,
          useNativeDriver: true,
        }).start();
      },
    })
  ).current;

  const deleteBgOpacity = translateX.interpolate({
    inputRange: [-60, -1, 0, 1, 60],
    outputRange: [1, 1, 0, 1, 1],
    extrapolate: 'clamp',
  });

  const cardContent = (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={onPress}
      onLongPress={onLongPress}
    >
      {/* Ô vuông chữ cái đầu */}
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {homestay.name.charAt(0).toUpperCase()}
        </Text>
      </View>

      {/* Tên và khu vực */}
      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>
            {homestay.name}
          </Text>
          {isFavorite && <Text style={styles.heart}>♥</Text>}
        </View>
        <Text style={styles.area} numberOfLines={1}>
          {homestay.area}
        </Text>
      </View>

      {/* Giá */}
      <Text style={styles.price}>
        {homestay.price.toLocaleString('vi-VN')} đ
      </Text>
    </Pressable>
  );

  if (!onDelete) {
    return cardContent;
  }

  return (
    <View style={styles.swipeContainer}>
      <Animated.View style={[styles.deleteBg, { opacity: deleteBgOpacity }]}>
        <Text style={styles.deleteText}>Xoá</Text>
        <Text style={styles.deleteText}>Xoá</Text>
      </Animated.View>
      <Animated.View
        style={{ transform: [{ translateX }] }}
        {...panResponder.panHandlers}
      >
        {cardContent}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  swipeContainer: {
    borderRadius: radius.card,
    overflow: 'hidden',
  },
  deleteBg: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.accent,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: space.lg,
    borderRadius: radius.card,
  },
  deleteText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.card,
    gap: 12,
    borderWidth: 1,
    borderColor: '#e5e5ea',
  },
  cardPressed: {
    opacity: 0.85,
  },
  avatar: {
    width: 48,
    height: 48,
    backgroundColor: colors.brand,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  info: {
    flex: 1,
    gap: 4,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.ink,
    flexShrink: 1,
  },
  heart: {
    fontSize: 18,
    color: colors.accent,
  },
  area: {
    fontSize: 14,
    color: colors.mute,
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.brand,
  },
});