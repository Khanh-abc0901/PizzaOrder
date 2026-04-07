import React, { useLayoutEffect, useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import menu from '../data/menu.json';
import { useCart } from '../context/CartContext';
import { imageMap } from '../utils/imageMap';
import { formatMoney, getDefaultSize } from '../utils/price';

export default function HomeScreen({ navigation }) {
  const [selectedCategoryId, setSelectedCategoryId] = useState(menu.categories[0]?.id);
  const { totalQuantity } = useCart();

  useLayoutEffect(() => {
    navigation.setOptions({
      title: 'Pizza Order',
      headerRight: () => (
        <TouchableOpacity style={styles.cartButton} onPress={() => navigation.navigate('Cart')}>
          <Text style={styles.cartButtonText}>Cart ({totalQuantity})</Text>
        </TouchableOpacity>
      )
    });
  }, [navigation, totalQuantity]);

  const filteredProducts = useMemo(() => {
    return menu.products.filter((item) => item.categoryId === selectedCategoryId);
  }, [selectedCategoryId]);

  const renderCategory = ({ item }) => {
    const isActive = item.id === selectedCategoryId;
    return (
      <TouchableOpacity
        style={[styles.categoryChip, isActive && styles.categoryChipActive]}
        onPress={() => setSelectedCategoryId(item.id)}
      >
        <Text style={[styles.categoryChipText, isActive && styles.categoryChipTextActive]}>
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderProduct = ({ item }) => {
    const defaultSize = getDefaultSize(item);

    return (
      <View style={styles.card}>
        <Image source={imageMap[item.imageKey]} style={styles.productImage} />
        <Text numberOfLines={2} style={styles.productName}>
          {item.name}
        </Text>
        <Text style={styles.productPrice}>{formatMoney(defaultSize?.price || 0)}</Text>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('Order', { productId: item.id })}
        >
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        ListHeaderComponent={
          <>
            <View style={styles.storeCard}>
              <Image source={imageMap[menu.restaurant.logo]} style={styles.logo} />
              <View style={styles.storeInfo}>
                <Text style={styles.storeName}>{menu.restaurant.name}</Text>
                <Text style={styles.storeMeta}>{menu.restaurant.tags.join(' • ')}</Text>
                <Text style={styles.storeMeta}>
                  ⭐ {menu.restaurant.rating}.0 • {menu.restaurant.reviewCount} reviews
                </Text>
                <View style={styles.badgesRow}>
                  <View style={[styles.badge, styles.openBadge]}>
                    <Text style={styles.openBadgeText}>{menu.restaurant.status}</Text>
                  </View>
                  <View style={[styles.badge, styles.timeBadge]}>
                    <Text style={styles.timeBadgeText}>{menu.restaurant.deliveryTime}</Text>
                  </View>
                </View>
              </View>
            </View>

            <FlatList
              horizontal
              data={menu.categories}
              keyExtractor={(item) => item.id}
              renderItem={renderCategory}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoriesList}
            />
          </>
        }
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={renderProduct}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<Text style={styles.emptyText}>Không có sản phẩm trong danh mục này.</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f7f7'
  },
  listContent: {
    padding: 16,
    paddingBottom: 32
  },
  storeCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 }
  },
  logo: {
    width: 72,
    height: 72,
    borderRadius: 36,
    marginRight: 12
  },
  storeInfo: {
    flex: 1,
    justifyContent: 'center'
  },
  storeName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#222'
  },
  storeMeta: {
    color: '#666',
    marginTop: 4
  },
  badgesRow: {
    flexDirection: 'row',
    marginTop: 10
  },
  badge: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10
  },
  openBadge: {
    backgroundColor: '#7AC943'
  },
  timeBadge: {
    backgroundColor: '#efefef'
  },
  openBadgeText: {
    color: '#fff',
    fontWeight: '700'
  },
  timeBadgeText: {
    color: '#444',
    fontWeight: '600'
  },
  categoriesList: {
    paddingBottom: 14
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 22,
    backgroundColor: '#ebebeb',
    marginRight: 10
  },
  categoryChipActive: {
    backgroundColor: '#7AC943'
  },
  categoryChipText: {
    fontWeight: '600',
    color: '#555'
  },
  categoryChipTextActive: {
    color: '#fff'
  },
  columnWrapper: {
    justifyContent: 'space-between'
  },
  card: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 }
  },
  productImage: {
    width: '100%',
    height: 120,
    resizeMode: 'contain'
  },
  productName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
    minHeight: 42,
    marginTop: 8
  },
  productPrice: {
    color: '#7AC943',
    fontSize: 16,
    fontWeight: '700',
    marginVertical: 8
  },
  addButton: {
    backgroundColor: '#7AC943',
    borderRadius: 10,
    alignItems: 'center',
    paddingVertical: 10
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '700'
  },
  cartButton: {
    backgroundColor: '#7AC943',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10
  },
  cartButtonText: {
    color: '#fff',
    fontWeight: '700'
  },
  emptyText: {
    textAlign: 'center',
    color: '#777',
    marginTop: 16
  }
});
