export type NavSection =
  | 'overview'
  | 'orders'
  | 'whatsapp-inbox'
  | 'products-menu'
  | 'customers'
  | 'auto-replies'
  | 'marketing-offers'
  | 'sales-reports'
  | 'settings';

export type OrderStatus =
  | 'New'
  | 'Confirmed'
  | 'Preparing'
  | 'Ready for Pickup'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled';

export interface OrderTimelineEvent {
  label: string;
  time: string;
  highlight?: boolean;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  phone: string;
  address: string;
  product: string;
  size: string;
  flavour: string;
  qty: number;
  schedule: string;
  deliveryDateIso: string;
  notes: string;
  paymentMethod: string;
  paymentStatus: string;
  totalAmount: number;
  status: OrderStatus;
  bookingType: string;
  timeline: OrderTimelineEvent[];
}

export type ProductCategory =
  | 'Cakes'
  | 'Cupcakes & Brownies'
  | 'Cookies & Donuts'
  | 'Dessert Boxes';

export type ProductAvailability = 'Available' | 'Made to Order' | 'Out of Stock';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  badgeLabel: string;
  badgeBlush?: boolean;
  prepTime: string;
  availability: ProductAvailability;
  image: string;
  ordersCount: number;
  cakeSize?: string;
  flavourFrosting?: string;
  customInstructions?: string;
}

export type CustomerTag = 'VIP Customer' | 'Repeat Buyer' | 'New Customer';

export interface Customer {
  id: string;
  name: string;
  phone: string;
  avatar: string;
  tag: CustomerTag;
  ordersCount: number;
  totalSpending: number;
  lastPurchase: string;
  favourites: string[];
  preferences: string;
  notes: string;
  previousPurchases: { item: string; price: number }[];
  orderHistory: { orderId: string; item: string; price: number }[];
}

export interface ChatMessage {
  id: string;
  sender: 'customer' | 'bakery';
  isAutoReply?: boolean;
  text: string;
  time: string;
  read?: boolean;
}

export interface ChatExtraction {
  product: string;
  size: string;
  qty: number;
  delivery: string;
  custom: string;
  estimatedTotal: number;
}

export interface ChatThread {
  id: string;
  customerId: string;
  name: string;
  phone: string;
  statusText: string;
  avatar: string;
  lastTime: string;
  unreadCount: number;
  currentOrderId: string;
  currentOrderStatusLabel: string;
  messages: ChatMessage[];
  extraction: ChatExtraction;
}

export type ReplyLanguage = 'Roman Urdu' | 'English' | 'Urdu';

export interface AutoReplyRule {
  id: string;
  title: string;
  triggerHint: string;
  enabled: boolean;
  messages: Record<ReplyLanguage, string>;
}

export interface Campaign {
  id: string;
  title: string;
  status: 'Active' | 'Previous';
  targetSummary: string;
  previewText: string;
  audienceLabel: string;
  image: string;
  discountType?: string;
  discountValue?: number;
  startDate?: string;
  endDate?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  subtitle: string;
  targetSection: NavSection;
  read: boolean;
}

export interface BusinessSettings {
  businessName: string;
  category: string;
  description: string;
  contactNumber: string;
  workingHours: string;
  address: string;
  whatsappConnected: boolean;
  languagePreference: 'Roman Urdu + English' | 'English' | 'Urdu';
  paymentMethods: {
    jazzCash: boolean;
    easypaisa: boolean;
    cod: boolean;
  };
  notifications: {
    newOrder: boolean;
    payment: boolean;
    customerMessage: boolean;
  };
  planName: string;
}
