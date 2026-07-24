"use client";

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react";
import type { Cart, CartItem, Order } from "@/types";
import { toast } from "sonner";
import { createOrder } from "@/lib/api";

interface CartContextType {
  cart: Cart;
  addItem: (item: Omit<CartItem, "id" | "totalPrice">) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  itemCount: number;
  orders: Order[];
  placeOrder: (customerInfo: CustomerInfo) => Promise<string>;
}

interface CustomerInfo {
  fullName: string;
  phone: string;
  city: string;
  address: string;
}

const CART_KEY = "mpm_cart";
const ORDERS_KEY = "mpm_orders";

const CartContext = createContext<CartContextType | null>(null);

const EMPTY_CART: Cart = { id: "cart-1", items: [], subtotal: 0, discount: 0, shipping: 0, tax: 0, total: 0, itemCount: 0 };

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart>(EMPTY_CART);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(CART_KEY);
    if (stored) {
      try { setCart(JSON.parse(stored)); } catch { /* fall through */ }
    }
    const storedOrders = localStorage.getItem(ORDERS_KEY);
    if (storedOrders) {
      try { setOrders(JSON.parse(storedOrders)); } catch { /* fall through */ }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }, [orders]);

  const calculateCart = useCallback((items: CartItem[]): Cart => {
    const subtotal = items.reduce((sum, item) => sum + item.totalPrice, 0);
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const shipping = subtotal > 400 ? 0 : 30;
    const tax = subtotal * 0.2;
    const total = subtotal + shipping + tax;
    return { id: "cart-1", items, subtotal, discount: 0, shipping, tax, total, itemCount };
  }, []);

  const addItem = useCallback(
    (item: Omit<CartItem, "id" | "totalPrice">) => {
      setCart((prev) => {
        const existing = prev.items.find(
          (i) => i.productId === item.productId && i.variantId === item.variantId
        );
        let newItems;
        if (existing) {
          newItems = prev.items.map((i) =>
            i.id === existing.id
              ? { ...i, quantity: i.quantity + item.quantity, totalPrice: (i.quantity + item.quantity) * i.price }
              : i
          );
        } else {
          const newItem: CartItem = {
            ...item,
            id: `cart-item-${Date.now()}`,
            totalPrice: item.quantity * item.price,
          };
          newItems = [...prev.items, newItem];
        }
        return calculateCart(newItems);
      });
    },
    [calculateCart]
  );

  const removeItem = useCallback(
    (itemId: string) => {
      setCart((prev) => {
        const newItems = prev.items.filter((i) => i.id !== itemId);
        return calculateCart(newItems);
      });
    },
    [calculateCart]
  );

  const updateQuantity = useCallback(
    (itemId: string, quantity: number) => {
      if (quantity < 1) return;
      setCart((prev) => {
        const newItems = prev.items.map((i) =>
          i.id === itemId
            ? { ...i, quantity, totalPrice: quantity * i.price }
            : i
        );
        return calculateCart(newItems);
      });
    },
    [calculateCart]
  );

  const clearCart = useCallback(() => {
    setCart({ id: "cart-1", items: [], subtotal: 0, discount: 0, shipping: 0, tax: 0, total: 0, itemCount: 0 });
  }, []);

  const placeOrder = useCallback(async (customerInfo: CustomerInfo): Promise<string> => {
    const orderNumber = `MPM-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    // Build order payload for API
    const orderPayload = {
      orderNumber,
      guestEmail: null,
      guestPhone: customerInfo.phone,
      guestName: customerInfo.fullName,
      guestCity: customerInfo.city,
      guestAddress: customerInfo.address,
      shippingAddressId: null,
      billingAddressId: null,
      subtotal: cart.subtotal,
      discountAmount: cart.discount,
      shippingCost: cart.shipping,
      taxAmount: cart.tax,
      total: cart.total,
      currency: "MAD",
      paymentMethod: "CASH_ON_DELIVERY",
      status: "PENDING",
      paymentStatus: "PENDING",
      shippingStatus: "PENDING",
      items: cart.items.map((item) => ({
        productId: item.productId,
        variantId: item.variantId || null,
        productName: item.product.name,
        productNameAr: item.product.nameAr || null,
        variantName: item.variant?.name || null,
        sku: item.variant?.sku || null,
        image: item.product.images[0]?.url || null,
        unitPrice: item.price,
        originalPrice: item.variant?.compareAtPrice || null,
        quantity: item.quantity,
        totalPrice: item.totalPrice,
        taxRate: 0,
        taxAmount: 0,
      })),
    };

    // Send to API
    try {
      const res: any = await createOrder(orderPayload);
      const createdOrder = res.data || res;
      const now = new Date().toISOString();

      const order: Order = {
        id: createdOrder.id || orderNumber,
        orderNumber: createdOrder.orderNumber || orderNumber,
        status: "PENDING",
        paymentStatus: "PENDING",
        shippingStatus: "PENDING",
        items: cart.items.map((item) => ({
          id: item.id,
          productId: item.productId,
          productName: item.product.name,
          productImage: item.product.images[0]?.url,
          variantName: item.variant?.name,
          unitPrice: item.price,
          quantity: item.quantity,
          totalPrice: item.totalPrice,
        })),
        subtotal: cart.subtotal,
        discount: cart.discount,
        shipping: cart.shipping,
        tax: cart.tax,
        total: cart.total,
        currency: "MAD",
        paymentMethod: "CASH_ON_DELIVERY",
        shippingAddress: {
          id: `addr-${Date.now()}`,
          type: "SHIPPING",
          firstName: customerInfo.fullName.split(" ")[0] || customerInfo.fullName,
          lastName: customerInfo.fullName.split(" ").slice(1).join(" ") || "",
          phone: customerInfo.phone,
          address1: customerInfo.address,
          city: customerInfo.city,
          country: "Maroc",
          isDefault: true,
        },
        billingAddress: {
          id: `addr-${Date.now()}-bill`,
          type: "BILLING",
          firstName: customerInfo.fullName.split(" ")[0] || customerInfo.fullName,
          lastName: customerInfo.fullName.split(" ").slice(1).join(" ") || "",
          phone: customerInfo.phone,
          address1: customerInfo.address,
          city: customerInfo.city,
          country: "Maroc",
          isDefault: true,
        },
        createdAt: now,
        updatedAt: now,
      };

      setOrders((prev) => [order, ...prev]);
      clearCart();
      return order.orderNumber;
    } catch (err: any) {
      throw new Error(err.message || "Erreur lors de la création de la commande");
    }
  }, [cart, clearCart]);

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        itemCount: cart.itemCount,
        orders,
        placeOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
