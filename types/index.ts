export type UserRole = "user" | "manager" | "admin";

export interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zip?: string;
    country?: string;
  };
  role: UserRole;
  isVerified: boolean;
  createdAt: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parent?: string | null;
  isFeatured: boolean;
}

export interface ProductSpecification {
  key: string;
  value: string;
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  brand: string;
  category: Category | string;
  description: string;
  shortSummary?: string;
  seoDescription?: string;
  price: number;
  discountPrice?: number;
  currency: string;
  stock: number;
  images: string[];
  specifications: ProductSpecification[];
  ratingAverage: number;
  ratingCount: number;
  tags: string[];
  isFeatured: boolean;
  isFlashSale: boolean;
  flashSaleEndsAt?: string;
  createdAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type OrderStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";

export interface OrderItem {
  product: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

export interface ShippingAddress {
  fullName: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone: string;
}

export interface Order {
  _id: string;
  orderNumber: string;
  user: string | { _id: string; name: string; email: string };
  items: OrderItem[];
  shippingAddress: ShippingAddress;
  paymentMethod: "card" | "cod" | "paypal";
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
  subtotal: number;
  discount: number;
  shippingFee: number;
  tax: number;
  total: number;
  status: OrderStatus;
  trackingHistory: { status: OrderStatus; note?: string; date: string }[];
  createdAt: string;
}

export interface Review {
  _id: string;
  product: string;
  user: { _id: string; name: string; avatar?: string } | string;
  rating: number;
  title?: string;
  comment: string;
  verifiedPurchase: boolean;
  createdAt: string;
}

export interface Coupon {
  _id: string;
  code: string;
  type: "percentage" | "fixed";
  value: number;
  minPurchase: number;
  maxDiscount?: number;
  usageLimit: number;
  usedCount: number;
  expiresAt: string;
  isActive: boolean;
}

export interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  coverImage: string;
  excerpt: string;
  content: string;
  author: { _id: string; name: string; avatar?: string } | string;
  tags: string[];
  isPublished: boolean;
  createdAt: string;
}

export interface ApiMeta {
  page?: number;
  limit?: number;
  total?: number;
  totalPages?: number;
  [key: string]: unknown;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: ApiMeta;
}

export interface DashboardOverview {
  totalRevenue: number;
  totalOrders: number;
  totalUsers: number;
  totalProducts: number;
}

export interface SalesPoint {
  _id: string;
  revenue: number;
  orders: number;
}

export interface StatusBreakdown {
  _id: OrderStatus;
  count: number;
}

export interface TopCategory {
  _id: string;
  unitsSold: number;
}

export interface ProductQuery {
  page?: number;
  limit?: number;
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  search?: string;
  sort?: "newest" | "price_asc" | "price_desc" | "rating";
}
