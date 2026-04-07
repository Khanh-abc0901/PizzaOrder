import React, { useLayoutEffect } from 'react';
import {
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { useCart } from '../context/CartContext';
import { imageMap } from '../utils/imageMap';
import { formatMoney } from '../utils/price';

export default function CartScreen({ navigation }) {
  const { items, totalAmount, removeFromCart, clearCart } = useCart();

  useLayoutEffect(() => {
    navigation.setOptions({
      title: 'Cart',
      headerRight: () =>
        items.length > 0 ? (
          <TouchableOpacity onPress={clearCart}>
            <Text style={styles.clearText}>Clear</Text>
          </TouchableOpacity>
        ) : null
    });
  }, [navigation, items.length, clearCart]);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={imageMap[item.imageKey]} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.name}>{item.productName}</Text>
        <Text style={styles.meta}>Size: {item.selectedSize?.name}</Text>
        <Text style={styles.meta}>
          Add-ons:{' '}
          {item.selectedAddOns?.length > 0
            ? item.selectedAddOns.map((addOn) => addOn.name).join(', ')
            : 'Không có'}
        </Text>
        <Text style={styles.meta}>Quantity: {item.quantity}</Text>
        <Text style={styles.price}>Unit Price: {formatMoney(item.unitPrice)}</Text>
        <Text style={styles.total}>Line Total: {formatMoney(item.lineTotal)}</Text>

        <TouchableOpacity
          style={styles.removeButton}
          onPress={() => removeFromCart(item.cartItemId)}
        >
          <Text style={styles.removeButtonText}>Remove</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.cartItemId}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>Giỏ hàng đang trống</Text>
            <Text style={styles.emptyText}>Hãy quay lại màn hình Home để thêm sản phẩm.</Text>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.navigate('Home')}>
              <Text style={styles.backButtonText}>Go Home</Text>
            </TouchableOpacity>
          </View>
        }
      />

      <View style={styles.footer}>
        <Text style={styles.footerLabel}>Tổng đơn hàng</Text>
        <Text style={styles.footerValue}>{formatMoney(totalAmount)}</Text>
      </View>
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
    paddingBottom: 120
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 }
  },
  image: {
    width: 96,
    height: 96,
    resizeMode: 'contain',
    marginRight: 12
  },
  content: {
    flex: 1
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
    color: '#222',
    marginBottom: 6
  },
  meta: {
    color: '#555',
    marginBottom: 3
  },
  price: {
    marginTop: 6,
    color: '#555'
  },
  total: {
    marginTop: 4,
    color: '#7AC943',
    fontWeight: '700'
  },
  removeButton: {
    marginTop: 10,
    backgroundColor: '#e74c3c',
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10
  },
  removeButtonText: {
    color: '#fff',
    fontWeight: '700'
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#fff',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#ddd',
    paddingHorizontal: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  footerLabel: {
    color: '#666',
    fontSize: 14
  },
  footerValue: {
    color: '#222',
    fontSize: 24,
    fontWeight: '700'
  },
  emptyBox: {
    marginTop: 60,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 22,
    alignItems: 'center'
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#222'
  },
  emptyText: {
    color: '#666',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 22
  },
  backButton: {
    marginTop: 16,
    backgroundColor: '#7AC943',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 10
  },
  backButtonText: {
    color: '#fff',
    fontWeight: '700'
  },
  clearText: {
    color: '#e74c3c',
    fontWeight: '700'
  }
});
