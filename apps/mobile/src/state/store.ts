import create from 'zustand';

interface CartItem {
  skuId: string;
  qty: number;
}

interface CartState {
  items: CartItem[];
  addItem: (skuId: string) => void;
  clear: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  addItem: (skuId: string) => set((state) => ({
    items: [...state.items, { skuId, qty: 1 }]
  })),
  clear: () => set({ items: [] })
}));
