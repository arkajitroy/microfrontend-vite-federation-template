/// <reference types="vite/client" />

declare module "ui/*" {
  const Component: import("react").ComponentType<unknown>;
  export default Component;
}

declare module "ui/Header" {
  const Header: import("react").ComponentType<unknown>;
  export default Header;
}

declare module "ui/Button" {
  const Button: import("react").ComponentType<
    import("react").ButtonHTMLAttributes<HTMLButtonElement>
  >;
  export default Button;
}

declare module "ui/Card" {
  export interface CardProps {
    title: string;
    description: string;
    children?: import("react").ReactNode;
  }
  const Card: import("react").ComponentType<CardProps>;
  export default Card;
}

declare module "ui/ProductCard" {
  export interface ProductCardProps {
    name: string;
    price: number;
    image?: string;
    inStock?: boolean;
  }
  const ProductCard: import("react").ComponentType<ProductCardProps>;
  export default ProductCard;
}

declare module "cart/Cart" {
  const Cart: import("react").ComponentType<unknown>;
  export default Cart;
}
