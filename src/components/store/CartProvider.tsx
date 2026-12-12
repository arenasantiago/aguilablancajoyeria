"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { trackEvent } from "@/lib/analytics";

export interface CartItem {
  variantId: string;
  productId: string;
  slug: string;
  name: string;
  sku: string;
  silverPurity: string;
  sizeOrLength: string;
  priceCop: number;
  imageUrl: string;
  maxStock: number;
  quantity: number;
}

export interface AppliedCoupon {
  code: string;
  type: string;
  value: number;
  discountCop: number;
  freeShipping: boolean;
}

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotalCop: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (variantId: string) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  clearCart: () => void;
  coupon: AppliedCoupon | null;
  setCoupon: (coupon: AppliedCoupon | null) => void;
  isGift: boolean;
  setIsGift: (value: boolean) => void;
  giftMessage: string;
  setGiftMessage: (value: string) => void;
}

const STORAGE_KEY = "ab_cart_v1";

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [coupon, setCoupon] = useState<AppliedCoupon | null>(null);
  const [isGift, setIsGift] = useState(false);
  const [giftMessage, setGiftMessage] = useState("");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.items)) setItems(parsed.items);
        if (typeof parsed.isGift === "boolean") setIsGift(parsed.isGift);
        if (typeof parsed.giftMessage === "string")
          setGiftMessage(parsed.giftMessage);
      }
    } catch {
      // Ignore storage read errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ items, isGift, giftMessage })
      );
    } catch {
      // Ignore storage write errors
    }
  }, [items, isGift, giftMessage, hydrated]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback(
    (newItem: Omit<CartItem, "quantity">, quantity = 1) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.variantId === newItem.variantId);
        if (existing) {
          const nextQty = Math.min(
            existing.maxStock,
            existing.quantity + quantity
          );
          return prev.map((i) =>
            i.variantId === newItem.variantId ? { ...i, quantity: nextQty } : i
          );
        }
        return [
          ...prev,
          { ...newItem, quantity: Math.min(newItem.maxStock, Math.max(1, quantity)) },
        ];
      });
      trackEvent("add_to_cart", {
        value: newItem.priceCop * quantity,
        items: [
          {
            item_id: newItem.sku,
            item_name: newItem.name,
            item_variant: `${newItem.silverPurity} / ${newItem.sizeOrLength}`,
            price: newItem.priceCop,
            quantity,
          },
        ],
      });
      setIsOpen(true);
    },
    []
  );

  const removeItem = useCallback((variantId: string) => {
    setItems((prev) => {
      const target = prev.find((i) => i.variantId === variantId);
      if (target) {
        trackEvent("remove_from_cart", {
          value: target.priceCop * target.quantity,
          items: [{ item_id: target.sku, item_name: target.name }],
        });
      }
      return prev.filter((i) => i.variantId !== variantId);
    });
  }, []);

  const updateQuantity = useCallback((variantId: string, quantity: number) => {
    setItems((prev) => {
      if (quantity <= 0) return prev.filter((i) => i.variantId !== variantId);
      return prev.map((i) =>
        i.variantId === variantId
          ? { ...i, quantity: Math.min(i.maxStock, quantity) }
          : i
      );
    });
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setCoupon(null);
    setIsGift(false);
    setGiftMessage("");
  }, []);

  const itemCount = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const subtotalCop = useMemo(
    () => items.reduce((sum, i) => sum + i.priceCop * i.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      itemCount,
      subtotalCop,
      isOpen,
      openCart,
      closeCart,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      coupon,
      setCoupon,
      isGift,
      setIsGift,
      giftMessage,
      setGiftMessage,
    }),
    [
      items,
      itemCount,
      subtotalCop,
      isOpen,
      openCart,
      closeCart,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      coupon,
      isGift,
      giftMessage,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
