import { FlatList, StyleSheet, Text, View } from 'react-native';
import HomestayCard from '../components/HomestayCard';
import { colors, space } from '../theme';
import type { Homestay } from '../types';

interface FavoritesScreenProps {
  homestays: Homestay[];
  onPressItem: (homestay: Homestay) => void;
  onToggleFavorite: (id: string) => void;
}

export default function FavoritesScreen({
  homestays,
  onPressItem,
  onToggleFavorite,
}: FavoritesScreenProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.hint}>Nhấn giữ thẻ để bỏ đánh dấu yêu thích</Text>

      <FlatList
        data={homestays}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <HomestayCard
            homestay={item}
            isFavorite
            onPress={() => onPressItem(item)}
            onLongPress={() => onToggleFavorite(item.id)}
          />
        )}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyHeart}>♡</Text>
            <Text style={styles.emptyTitle}>Chưa có homestay yêu thích</Text>
            <Text style={styles.emptyDesc}>
              Quay lại mục Khám phá và nhấn giữ thẻ để thêm vào đây.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: space.md,
    paddingTop: space.md,
  },
  hint: {
    fontSize: 13,
    color: colors.mute,
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  listContent: {
    paddingBottom: space.lg,
    flexGrow: 1,
  },
  emptyBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: space.lg,
    paddingBottom: space.lg,
    gap: 8,
  },
  emptyHeart: {
    fontSize: 40,
    color: colors.mute,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.ink,
    textAlign: 'center',
  },
  emptyDesc: {
    fontSize: 14,
    color: colors.mute,
    textAlign: 'center',
    lineHeight: 20,
  },
});
