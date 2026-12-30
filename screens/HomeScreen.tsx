import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HomestayCard from '../components/HomestayCard';
import FavoritesScreen from './FavoritesScreen';
import { fetchHomestays } from '../services/api';
import { colors, radius, space } from '../theme';
import type { Homestay, RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;
type TabKey = 'explore' | 'favorites';

export default function HomeScreen({ navigation, route }: Props) {
  const insets = useSafeAreaInsets();
  const [homestays, setHomestays] = useState<Homestay[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<TabKey>('explore');

  useEffect(() => {
    async function loadData() {
      const data = await fetchHomestays();
      setHomestays(data);
      setLoading(false);
    }

    loadData();
  }, []);

  // Khi hoàn tất đặt phòng, tự chuyển về tab Khám phá
  useEffect(() => {
    if (route.params?.resetToExplore) {
      setActiveTab('explore');
    }
  }, [route.params?.resetToExplore]);

  // Lọc danh sách theo tên (không phân biệt hoa/thường)
  const filteredHomestays = homestays.filter((item) =>
    item.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  // Danh sách các homestay đã nhấn giữ yêu thích
  const favoriteHomestays = homestays.filter((item) =>
    favoriteIds.includes(item.id)
  );

  // Nhấn giữ để đánh dấu hoặc bỏ đánh dấu yêu thích
  function toggleFavorite(id: string) {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  // Vuốt ngang để xoá homestay khỏi danh sách (và bỏ khỏi yêu thích nếu có)
  function deleteHomestay(id: string) {
    setHomestays((prev) => prev.filter((item) => item.id !== id));
    setFavoriteIds((prev) => prev.filter((item) => item !== id));
  }

  function openDetail(homestay: Homestay) {
    navigation.navigate('Detail', { homestay });
  }

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.brand} />
        <Text style={styles.loadingText}>Đang tải danh sách...</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      {/* Nội dung trang đang chọn */}
      {activeTab === 'explore' ? (
        <View style={styles.container}>
          {/* Ô tìm kiếm */}
          <View style={styles.searchBox}>
            <TextInput
              style={styles.input}
              placeholder="Tìm homestay theo tên..."
              placeholderTextColor={colors.mute}
              value={search}
              onChangeText={setSearch}
            />
            {search.length > 0 && (
              <Pressable onPress={() => setSearch('')} style={styles.clearBtn}>
                <Text style={styles.clearText}>✕</Text>
              </Pressable>
            )}
          </View>

          <Text style={styles.hint}>Nhấn giữ để yêu thích • Vuốt ngang để xoá</Text>

          {/* Danh sách homestay */}
          <FlatList
            data={filteredHomestays}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => (
              <HomestayCard
                homestay={item}
                isFavorite={favoriteIds.includes(item.id)}
                onPress={() => openDetail(item)}
                onLongPress={() => toggleFavorite(item.id)}
                onDelete={() => deleteHomestay(item.id)}
              />
            )}
            ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
            ListEmptyComponent={
              <Text style={styles.empty}>Không tìm thấy</Text>
            }
          />
        </View>
      ) : (
        <FavoritesScreen
          homestays={favoriteHomestays}
          onPressItem={openDetail}
          onToggleFavorite={toggleFavorite}
        />
      )}

      {/* Thanh điều hướng phía dưới */}
      <View style={[styles.tabBar, { paddingBottom: Math.max(insets.bottom, 10) }]}>
        <Pressable
          style={styles.tabItem}
          onPress={() => setActiveTab('explore')}
        >
          <Text style={[styles.tabIcon, activeTab !== 'explore' && styles.tabIconInactive]}>
            🏠
          </Text>
          <Text
            style={[
              styles.tabLabel,
              activeTab === 'explore' && styles.tabLabelActive,
            ]}
          >
            Khám phá
          </Text>
        </Pressable>

        <Pressable
          style={styles.tabItem}
          onPress={() => setActiveTab('favorites')}
        >
          <Text
            style={[
              styles.tabHeart,
              activeTab === 'favorites' ? styles.tabHeartActive : styles.tabHeartInactive,
            ]}
          >
            {activeTab === 'favorites' ? '♥' : '♡'}
          </Text>
          <Text
            style={[
              styles.tabLabel,
              activeTab === 'favorites' && styles.tabHeartLabelActive,
            ]}
          >
            Yêu thích
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: space.md,
    paddingTop: space.md,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.bg,
    gap: 12,
  },
  loadingText: {
    fontSize: 15,
    color: colors.mute,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: '#d1d1d6',
    paddingHorizontal: space.md,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.ink,
  },
  clearBtn: {
    padding: 6,
  },
  clearText: {
    fontSize: 16,
    color: colors.mute,
  },
  hint: {
    fontSize: 13,
    color: colors.mute,
    marginTop: space.sm,
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  listContent: {
    paddingBottom: space.lg,
  },
  empty: {
    textAlign: 'center',
    fontSize: 16,
    marginTop: space.lg,
    color: colors.mute,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: '#e5e5ea',
    paddingTop: 10,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  tabIcon: {
    fontSize: 20,
  },
  tabIconInactive: {
    opacity: 0.45,
  },
  tabHeart: {
    fontSize: 22,
    lineHeight: 24,
  },
  tabHeartActive: {
    color: colors.accent,
  },
  tabHeartInactive: {
    color: colors.mute,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.mute,
  },
  tabLabelActive: {
    color: colors.brand,
  },
  tabHeartLabelActive: {
    color: colors.accent,
  },
});