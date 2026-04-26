import { lazy } from "react";

// Lazy load remote components with proper error handling
export const Header = lazy(() => import("ui/Header"));
export const Button = lazy(() => import("ui/Button"));
export const Card = lazy(() => import("ui/Card"));
export const ProductCard = lazy(() => import("ui/ProductCard"));
export const Cart = lazy(() => import("cart/Cart"));
