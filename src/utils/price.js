export const formatMoney = (value) => `$ ${Number(value).toFixed(2)}`;

export const getDefaultSize = (product) => {
  return product?.sizes?.find((size) => size.isDefault) || product?.sizes?.[0] || null;
};

export const calcUnitPrice = (product, selectedSizeId, selectedAddOnIds = []) => {
  const size = product?.sizes?.find((item) => item.id === selectedSizeId);
  const addOnTotal = (product?.addOns || [])
    .filter((item) => selectedAddOnIds.includes(item.id))
    .reduce((sum, item) => sum + item.price, 0);

  return Number(((size?.price || 0) + addOnTotal).toFixed(2));
};

export const calcLineTotal = (unitPrice, quantity) => {
  return Number((unitPrice * quantity).toFixed(2));
};

export const calcCartTotal = (items = []) => {
  return Number(items.reduce((sum, item) => sum + item.lineTotal, 0).toFixed(2));
};
