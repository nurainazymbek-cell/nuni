'use client';

import { useSyncExternalStore, useCallback, useEffect } from "react"
import type { Product } from "./products"

export interface CartItem {
  product: Product
  size: number
  quantity: number
}

type CartListener = () => void

const CART_STORAGE_KEY = "nateya-academy-cart"
let cartItems: CartItem[] = []
let initialized = false
const listeners = new Set<CartListener>()

function emitChange() {
  for (const listener of listeners) {
    listener()
  }
}

function saveToStorage() {
  if (typeof window !== "undefined") {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems))
  }
}

function loadFromStorage() {
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem(CART_STORAGE_KEY)
    if (saved) {
      try {
        cartItems = JSON.parse(saved)
      } catch (e) {
        console.error("Failed to parse cart items", e)
      }
    }
  }
}

function subscribe(listener: CartListener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getSnapshot(): CartItem[] {
  return cartItems
}



export function addToCart(product: Product, size: number) {
  const existing = cartItems.find(
    (item) => item.product.id === product.id && item.size === size
  )
  if (existing) {
    cartItems = cartItems.map((item) =>
      item.product.id === product.id && item.size === size
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )
  } else {
    cartItems = [...cartItems, { product, size, quantity: 1 }]
  }
  saveToStorage()
  emitChange()
}

export function removeFromCart(productId: string, size: number) {
  cartItems = cartItems.filter(
    (item) => !(item.product.id === productId && item.size === size)
  )
  saveToStorage()
  emitChange()
}

export function updateQuantity(productId: string, size: number, quantity: number) {
  if (quantity <= 0) {
    removeFromCart(productId, size)
    return
  }
  cartItems = cartItems.map((item) =>
    item.product.id === productId && item.size === size
      ? { ...item, quantity }
      : item
  )
  saveToStorage()
  emitChange()
}

export function clearCart() {
  cartItems = []
  saveToStorage()
  emitChange()
}

export function getCartTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
}

export function getCartCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0)
}

const getServerSnapshot = () => []

export function useCart() {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  useEffect(() => {
    if (!initialized) {
      loadFromStorage()
      initialized = true
      emitChange()
    }
  }, [])

  const add = useCallback((product: Product, size: number) => {
    addToCart(product, size)
  }, [])

  const remove = useCallback((productId: string, size: number) => {
    removeFromCart(productId, size)
  }, [])

  const update = useCallback((productId: string, size: number, quantity: number) => {
    updateQuantity(productId, size, quantity)
  }, [])

  const clear = useCallback(() => {
    clearCart()
  }, [])

  return {
    items,
    add,
    remove,
    update,
    clear,
    total: getCartTotal(items),
    count: getCartCount(items),
  }
}
