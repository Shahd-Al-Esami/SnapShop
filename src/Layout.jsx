// ./Layout.jsx
import {
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useEffect,
  useState,
} from "react";
import CartDrawer, { getCartItemKey } from "./components/ui/CartDrawer";
import CheckoutModal from "./components/ui/CheckoutModal";

const CART_STORAGE_KEY = "snapaholicshop_cart_v1";
const CartContext = createContext(null);

export function CartProvider({ value, children }) {
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}

export default function Layout({ children, onCheckout, onCartStateChange }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutSnapshot, setCheckoutSnapshot] = useState({
    items: [],
    subtotal: 0,
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // تجاهل في حال امتلاء التخزين
    }
  }, [cartItems]);

  const handleAddToCart = (incomingItem) => {
    const defaultVariant =
      incomingItem.selectedVariant || incomingItem.variants?.[0] || null;

    const itemToStore = {
      ...incomingItem,
      selectedVariant: defaultVariant,
      price: defaultVariant?.price ?? incomingItem.price,
      originalPrice: defaultVariant?.originalPrice ?? incomingItem.originalPrice,
      image: defaultVariant?.image || incomingItem.image,
      quantity: incomingItem.quantity || 1,
    };

    const targetKey = getCartItemKey(itemToStore);

    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (entry) => getCartItemKey(entry) === targetKey
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity:
            (updated[existingIndex].quantity || 1) + itemToStore.quantity,
        };
        return updated;
      }
      return [...prev, itemToStore];
    });

    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (key, nextQty) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((item) => getCartItemKey(item) !== key));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        getCartItemKey(item) === key ? { ...item, quantity: nextQty } : item
      )
    );
  };

  const handleRemoveItem = (key) => {
    setCartItems((prev) => prev.filter((item) => getCartItemKey(item) !== key));
  };

  const handleClearCart = () => {
    setCartItems([]);
    try {
      window.localStorage.removeItem(CART_STORAGE_KEY);
    } catch {
      // تجاهل الخطأ
    }
  };

  const handleOpenCheckout = (items, subtotal) => {
    setCheckoutSnapshot({ items, subtotal });
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
    onCheckout?.(items, subtotal, handleClearCart);
  };

  const handleOrderSuccess = () => {
    handleClearCart();
  };

  const cartCount = cartItems.reduce(
    (sum, item) => sum + (item.quantity || 1),
    0
  );

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const contextValue = {
    cartItems,
    cartCount,
    isCartOpen,
    openCart,
    closeCart,
    onAddToCart: handleAddToCart,
    onUpdateQuantity: handleUpdateQuantity,
    onRemoveItem: handleRemoveItem,
    onClearCart: handleClearCart,
  };

  useEffect(() => {
    onCartStateChange?.(contextValue);
  }, [cartItems, isCartOpen, cartCount]);

  const enhancedChildren = Array.isArray(children)
    ? children.map((child) =>
        isValidElement(child)
          ? cloneElement(child, {
              onAddToCart: child.props.onAddToCart ?? handleAddToCart,
              onOpenCart: child.props.onOpenCart ?? openCart,
              cartCount: child.props.cartCount ?? cartCount,
            })
          : child
      )
    : isValidElement(children)
      ? cloneElement(children, {
          onAddToCart: children.props.onAddToCart ?? handleAddToCart,
          onOpenCart: children.props.onOpenCart ?? openCart,
          cartCount: children.props.cartCount ?? cartCount,
        })
      : children;

  return (
    <CartProvider value={contextValue}>
      {enhancedChildren}

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={closeCart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleOpenCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        items={checkoutSnapshot.items}
        subtotal={checkoutSnapshot.subtotal}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderSuccess={handleOrderSuccess}
      />
    </CartProvider>
  );
}