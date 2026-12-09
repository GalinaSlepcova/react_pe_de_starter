
import type { Product } from "../types";

export function getTotalStock(product: Product): number {
  return product.variants.reduce(
    (total, variant) => total + variant.quantity,
    0
  );
}

export function getStockLabel(product: Product): string {
  const totalStock = getTotalStock(product);

  if (totalStock <= 3) {
    return "Мало";
  }

  return "Много";
}


export function isLowStock(product: Product): boolean {
  return getTotalStock(product) <= 3;
}


export function getDiscountedPrice(
  basePrice: number,
  discountApplies: boolean
): number {
  if (!discountApplies) {
    return basePrice;
  }

  return Math.round(basePrice * 0.75);
}
