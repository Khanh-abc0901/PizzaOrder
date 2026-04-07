import React, { useMemo, useState } from 'react';
import {
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import menu from '../data/menu.json';
import { useCart } from '../context/CartContext';
import { imageMap } from '../utils/imageMap';
import { calcLineTotal, calcUnitPrice, formatMoney, getDefaultSize } from '../utils/price';

export default function OrderScreen({ route, navigation }) {
  const { productId } = route.params;
  const product = menu.products.find((item) => item.id === productId);
  const defaultSize = getDefaultSize(product);

  const [selectedSizeId, setSelectedSizeId] = useState(defaultSize?.id);
  const [selectedAddOnIds, setSelectedAddOnIds] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const unitPrice = useMemo(() => {
    return calcUnitPrice(product, selectedSizeId, selectedAddOnIds);
  }, [product, selectedSizeId, selectedAddOnIds]);

  const lineTotal = useMemo(() => {
    return calcLineTotal(unitPrice, quantity);
  }, [unitPrice, quantity]);

  const toggleAddOn = (addOnId) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(addOnId) ? prev.filter((id) => id !== addOnId) : [...prev, addOnId]
    );
  };

  const handleAddToCart = () => {
    const selectedSize = product.sizes.find((item) => item.id === selectedSizeId);
    const selectedAddOns = product.addOns.filter((item) => selectedAddOnIds.includes(item.id));

    addToCart({
      productId: product.id,
      productName: product.name,
      imageKey: product.imageKey,
      selectedSize,
      selectedAddOns,
      quantity,
      unitPrice,
      lineTotal
    });

    Alert.alert('Thành công', 'Đã thêm sản phẩm vào giỏ hàng.', [
      { text: 'Ở lại' },
      { text: 'Xem giỏ hàng', onPress: () => navigation.navigate('Cart') }
    ]);
  };

  if (!product) {
    return (
      <SafeAreaView style={styles.centered}>
        <Text>Không tìm thấy sản phẩm.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Image source={imageMap[product.imageKey]} style={styles.coverImage} />

        <View style={styles.content}>
          <Text style={styles.title}>{product.name}</Text>
          <Text style={styles.description}>{product.description}</Text>

          <Text style={styles.sectionTitle}>Select Size</Text>
          <View style={styles.groupBox}>
            {product.sizes.map((size) => {
              const isSelected = selectedSizeId === size.id;
              return (
                <TouchableOpacity
                  key={size.id}
                  style={styles.optionRow}
                  onPress={() => setSelectedSizeId(size.id)}
                >
                  <View style={styles.optionLeft}>
                    <View style={[styles.radioOuter, isSelected && styles.radioOuterActive]}>
                      {isSelected && <View style={styles.radioInner} />}
                    </View>
                    <Text style={styles.optionText}>{size.name}</Text>
                  </View>
                  <Text style={styles.optionPrice}>{formatMoney(size.price)}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.sectionTitle}>Choose Add Ons</Text>
          <View style={styles.groupBox}>
            {product.addOns.length === 0 ? (
              <Text style={styles.emptyGroupText}>Sản phẩm này không có add-ons.</Text>
            ) : (
              product.addOns.map((addOn) => {
                const isSelected = selectedAddOnIds.includes(addOn.id);
                return (
                  <TouchableOpacity
                    key={addOn.id}
                    style={styles.optionRow}
                    onPress={() => toggleAddOn(addOn.id)}
                  >
                    <View style={styles.optionLeft}>
                      <View style={[styles.checkbox, isSelected && styles.checkboxActive]}>
                        {isSelected && <Text style={styles.checkboxMark}>✓</Text>}
                      </View>
                      <Text style={styles.optionText}>{addOn.name}</Text>
                    </View>
                    <Text style={styles.optionPrice}>{formatMoney(addOn.price)}</Text>
                  </TouchableOpacity>
                );
              })
            )}
          </View>

          <Text style={styles.sectionTitle}>Quantity</Text>
          <View style={styles.quantityRow}>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={() => setQuantity((prev) => Math.max(1, prev - 1))}
            >
              <Text style={styles.quantityButtonText}>−</Text>
            </TouchableOpacity>

            <Text style={styles.quantityText}>{quantity}</Text>

            <TouchableOpacity
              style={styles.quantityButton}
              onPress={() => setQuantity((prev) => prev + 1)}
            >
              <Text style={styles.quantityButtonText}>＋</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{formatMoney(lineTotal)}</Text>
        </View>
        <TouchableOpacity style={styles.addButton} onPress={handleAddToCart}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  coverImage: {
    width: '100%',
    height: 250,
    resizeMode: 'cover'
  },
  content: {
    padding: 16,
    paddingBottom: 28
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#222'
  },
  description: {
    color: '#666',
    marginTop: 8,
    lineHeight: 22
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222',
    marginTop: 22,
    marginBottom: 10
  },
  groupBox: {
    backgroundColor: '#f8f8f8',
    borderRadius: 14,
    overflow: 'hidden'
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ddd'
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 12
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#bbb',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10
  },
  radioOuterActive: {
    borderColor: '#7AC943'
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#7AC943'
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#bbb',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10
  },
  checkboxActive: {
    borderColor: '#7AC943',
    backgroundColor: '#7AC943'
  },
  checkboxMark: {
    color: '#fff',
    fontWeight: '700'
  },
  optionText: {
    fontSize: 16,
    color: '#222'
  },
  optionPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: '#7AC943'
  },
  emptyGroupText: {
    color: '#666',
    padding: 14
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  quantityButton: {
    width: 48,
    height: 48,
    borderRadius: 10,
    backgroundColor: '#444',
    alignItems: 'center',
    justifyContent: 'center'
  },
  quantityButtonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700'
  },
  quantityText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#222',
    marginHorizontal: 20
  },
  bottomBar: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#ddd',
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff'
  },
  totalLabel: {
    color: '#666',
    fontSize: 13
  },
  totalValue: {
    fontSize: 22,
    fontWeight: '700',
    color: '#222'
  },
  addButton: {
    backgroundColor: '#7AC943',
    paddingHorizontal: 34,
    paddingVertical: 14,
    borderRadius: 12
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700'
  }
});
