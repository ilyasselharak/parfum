export interface Product {
  id: string;
  slug: string;
  name: string;
  nameAr?: string;
  subtitle?: string;
  description?: string;
  shortDescription?: string;
  brand?: Brand;
  brandId?: string;
  gender: Gender;
  concentration: Concentration;
  status: ProductStatus;
  basePrice: number;
  compareAtPrice?: number;
  discountPercentage?: number;
  images: ProductImage[];
  variants: ProductVariant[];
  categories: Category[];
  collections: Collection[];
  notes: ProductNote[];
  averageRating: number;
  reviewCount: number;
  totalSold: number;
  isBestseller: boolean;
  isNew: boolean;
  isFeatured: boolean;
  isLimited: boolean;
  season?: Season;
  occasion?: Occasion;
  longevity?: Longevity;
  projection?: Projection;
  quantity: number;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  canonicalUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductVariant {
  id: string;
  sku?: string;
  name: string;
  nameAr?: string;
  price: number;
  compareAtPrice?: number;
  quantity: number;
  isDefault: boolean;
  options?: Record<string, string>;
}

export interface ProductImage {
  id: string;
  url: string;
  alt?: string;
  altAr?: string;
  position: number;
  isPrimary: boolean;
  width?: number;
  height?: number;
}

export interface ProductNote {
  id: string;
  note: Note;
  type: NoteType;
}

export interface Brand {
  id: string;
  slug: string;
  name: string;
  nameAr?: string;
  description?: string;
  logo?: string;
  image?: string;
  country?: string;
  isFeatured: boolean;
  productCount?: number;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  nameAr?: string;
  description?: string;
  image?: string;
  parentId?: string;
  children?: Category[];
  productCount?: number;
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  nameAr?: string;
  subtitle?: string;
  subtitleAr?: string;
  description?: string;
  descriptionAr?: string;
  image?: string;
  bannerImage?: string;
  sortOrder?: number;
  isActive?: boolean;
  isFeatured?: boolean;
  productCount?: number;
}

export interface Note {
  id: string;
  slug: string;
  name: string;
  nameAr?: string;
  color?: string;
  icon?: string;
  image?: string;
}

export interface CartItem {
  id: string;
  productId: string;
  variantId?: string;
  product: Product;
  variant?: ProductVariant;
  quantity: number;
  price: number;
  totalPrice: number;
}

export interface Cart {
  id: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  itemCount: number;
  couponCode?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  shippingStatus: ShippingStatus;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  currency: string;
  paymentMethod: PaymentMethod;
  shippingAddress: Address;
  billingAddress: Address;
  trackingNumber?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  productImage?: string;
  variantName?: string;
  unitPrice: number;
  quantity: number;
  totalPrice: number;
}

export interface Address {
  id: string;
  type: AddressType;
  label?: string;
  firstName: string;
  lastName: string;
  company?: string;
  phone: string;
  address1: string;
  address2?: string;
  city: string;
  state?: string;
  postalCode?: string;
  country: string;
  isDefault: boolean;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title?: string;
  content?: string;
  images?: string[];
  isVerified: boolean;
  helpfulCount: number;
  createdAt: string;
  adminReply?: string;
  adminReplyAt?: string;
}

export interface Coupon {
  id: string;
  code: string;
  name: string;
  type: DiscountType;
  value: number;
  minOrderAmount?: number;
  maxDiscount?: number;
  startsAt?: string;
  expiresAt?: string;
  isValid: boolean;
  discountAmount?: number;
}

export interface User {
  id: string;
  email: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  avatar?: string;
  role: UserRole;
  addresses: Address[];
  totalOrders: number;
  totalSpent: number;
  loyaltyPoints: number;
  preferredLanguage: string;
  preferredCurrency: string;
  newsletterSubscribed: boolean;
  createdAt: string;
  updatedAt: string;
}

export type Gender = "MEN" | "WOMEN" | "UNISEX";
export type Concentration = "PARFUM" | "EDP" | "EDT" | "EDC" | "EDF" | "EXTRAIT" | "AFTER_SHAVE" | "BODY_SPRAY";
export type ProductStatus = "ACTIVE" | "DRAFT" | "ARCHIVED" | "OUT_OF_STOCK" | "DISCONTINUED";
export type NoteType = "TOP" | "MIDDLE" | "BASE";
export type Season = "SPRING" | "SUMMER" | "AUTUMN" | "WINTER" | "ALL_SEASON";
export type Occasion = "DAILY" | "WORK" | "EVENING" | "SPECIAL" | "NIGHT_OUT" | "DATE" | "FORMAL" | "CASUAL";
export type Longevity = "POOR" | "MODERATE" | "LONG" | "VERY_LONG" | "ETERNAL";
export type Projection = "INTIMATE" | "MODERATE" | "STRONG" | "HEAVY" | "MONSTER";
export type OrderStatus = "PENDING" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED" | "REFUNDED" | "RETURNED";
export type PaymentStatus = "PENDING" | "PAID" | "FAILED" | "REFUNDED" | "PARTIALLY_REFUNDED";
export type PaymentMethod = "CMI_CARD" | "CASH_ON_DELIVERY" | "PAYPAL" | "BANK_TRANSFER" | "WALLET";
export type ShippingStatus = "PENDING" | "PACKED" | "SHIPPED" | "IN_TRANSIT" | "OUT_FOR_DELIVERY" | "DELIVERED" | "FAILED" | "RETURNED";
export type DiscountType = "PERCENTAGE" | "FIXED_AMOUNT" | "BUY_X_GET_Y" | "FREE_SHIPPING";
export type AddressType = "SHIPPING" | "BILLING" | "BOTH";
export type UserRole = "CUSTOMER" | "ADMIN" | "SUPER_ADMIN" | "MODERATOR";
export type NotificationType = "ORDER" | "PROMOTION" | "REVIEW" | "WISHLIST" | "ACCOUNT" | "SHIPPING" | "SYSTEM";

export interface ProductFilter {
  brand?: string[];
  price?: { min?: number; max?: number };
  gender?: Gender[];
  collection?: string[];
  notes?: string[];
  concentration?: Concentration[];
  availability?: boolean;
  discount?: boolean;
  rating?: number;
  search?: string;
  sort?: "featured" | "newest" | "price_asc" | "price_desc" | "rating" | "bestseller" | "name_asc" | "name_desc";
  page?: number;
  limit?: number;
}


