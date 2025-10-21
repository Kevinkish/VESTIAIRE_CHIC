"use client";

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import type { CartItem, Product } from '@/lib/types';
import { useToast } from './use-toast';

type CartState = {
  items: CartItem[];
};

type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product; size: string; color: string } }
  | { type: 'REMOVE_ITEM'; payload: { id: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } };

const CartContext = createContext<{
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
  totalItems: number;
  totalPrice: number;
} | undefined>(undefined);

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, size, color } = action.payload;
      const cartItemId = `${product.id}-${size}-${color}`;
      const existingItem = state.items.find((item) => item.id === cartItemId);

      if (existingItem) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === cartItemId ? { ...item, quantity: item.quantity + 1 } : item
          ),
        };
      } else {
        const newItem: CartItem = {
          id: cartItemId,
          name: product.name,
          price: product.price,
          quantity: 1,
          image: {
            url: product.images[0].url,
            alt: product.images[0].alt,
          },
          size,
          color,
        };
        return {
          ...state,
          items: [...state.items, newItem],
        };
      }
    }
    case 'REMOVE_ITEM': {
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload.id),
      };
    }
    case 'UPDATE_QUANTITY': {
      return {
        ...state,
        items: state.items
          .map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: action.payload.quantity }
              : item
          )
          .filter((item) => item.quantity > 0), // Remove if quantity is 0
      };
    }
    default:
      return state;
  }
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
  
  const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ state, dispatch, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }

  const { toast } = useToast();

  const addToCart = (product: Product, size: string, color: string) => {
    context.dispatch({ type: 'ADD_ITEM', payload: { product, size, color } });
    toast({
      title: "Ajouté au panier",
      description: `${product.name} a été ajouté à votre panier.`,
    });
  };

  const removeFromCart = (id: string) => {
    context.dispatch({ type: 'REMOVE_ITEM', payload: { id } });
  };
  
  const updateQuantity = (id: string, quantity: number) => {
    context.dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  };


  return { ...context, addToCart, removeFromCart, updateQuantity };
};
