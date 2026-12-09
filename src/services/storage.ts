import type { Product, Order, ShopState } from "../types";

export function loadState(
  storageKey: string,
  initialProducts: Product[],
  initialOrders: Order[]
): ShopState {
  try {
    const savedData = localStorage.getItem(storageKey);

    if (savedData) {
      const parsedData = JSON.parse(savedData) as ShopState;

      if (
        Array.isArray(parsedData.products) &&
        Array.isArray(parsedData.orders)
      ) {
        return parsedData;
      }
    }
  } catch (error) {
    console.error("Ошибка загрузки данных:", error);
  }

  return {
    products: initialProducts,
    orders: initialOrders,
  };
}

export function saveState(
  storageKey: string,
  state: ShopState
): void {
  try {
    localStorage.setItem(
      storageKey,
      JSON.stringify(state)
    );
  } catch (error) {
    console.error("Ошибка сохранения данных:", error);
  }
}
