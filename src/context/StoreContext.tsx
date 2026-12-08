import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  AutoReplyRule,
  BusinessSettings,
  Campaign,
  ChatThread,
  Customer,
  NavSection,
  NotificationItem,
  Order,
  OrderStatus,
  Product,
  ReplyLanguage,
} from '../types';
import {
  ASSETS,
  INITIAL_AUTO_REPLIES,
  INITIAL_CAMPAIGNS,
  INITIAL_CHATS,
  INITIAL_CUSTOMERS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_SETTINGS,
} from '../data/initialData';

interface PersistedState {
  orders: Order[];
  products: Product[];
  customers: Customer[];
  chats: ChatThread[];
  autoReplies: AutoReplyRule[];
  masterAutoReplyEnabled: boolean;
  autoReplyLanguage: ReplyLanguage;
  campaigns: Campaign[];
  notifications: NotificationItem[];
  settings: BusinessSettings;
}

const STORAGE_KEY = 'chatkart_buttercream_bakery_v1';

const defaultState: PersistedState = {
  orders: INITIAL_ORDERS,
  products: INITIAL_PRODUCTS,
  customers: INITIAL_CUSTOMERS,
  chats: INITIAL_CHATS,
  autoReplies: INITIAL_AUTO_REPLIES,
  masterAutoReplyEnabled: true,
  autoReplyLanguage: 'Roman Urdu',
  campaigns: INITIAL_CAMPAIGNS,
  notifications: INITIAL_NOTIFICATIONS,
  settings: INITIAL_SETTINGS,
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      orders: parsed.orders?.length ? parsed.orders : INITIAL_ORDERS,
      products: parsed.products?.length ? parsed.products : INITIAL_PRODUCTS,
      customers: parsed.customers?.length ? parsed.customers : INITIAL_CUSTOMERS,
      chats: parsed.chats?.length ? parsed.chats : INITIAL_CHATS,
      autoReplies: parsed.autoReplies?.length ? parsed.autoReplies : INITIAL_AUTO_REPLIES,
      masterAutoReplyEnabled: parsed.masterAutoReplyEnabled ?? true,
      autoReplyLanguage: parsed.autoReplyLanguage ?? 'Roman Urdu',
      campaigns: parsed.campaigns?.length ? parsed.campaigns : INITIAL_CAMPAIGNS,
      notifications: parsed.notifications?.length ? parsed.notifications : INITIAL_NOTIFICATIONS,
      settings: parsed.settings ? { ...INITIAL_SETTINGS, ...parsed.settings } : INITIAL_SETTINGS,
    };
  } catch {
    return defaultState;
  }
}

interface StoreContextValue extends PersistedState {
  activeSection: NavSection;
  setActiveSection: (section: NavSection) => void;
  globalSearch: string;
  setGlobalSearch: (q: string) => void;
  selectedOrderId: string;
  setSelectedOrderId: (id: string) => void;
  selectedChatId: string;
  setSelectedChatId: (id: string) => void;
  selectedCustomerId: string;
  setSelectedCustomerId: (id: string) => void;
  pendingOrdersCount: number;
  unreadChatsCount: number;
  unreadNotificationsCount: number;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  createOrder: (newOrder: Omit<Order, 'id' | 'timeline'> & { id?: string }) => Order;
  createOrderFromChat: (chatId: string) => Order | null;
  addProduct: (product: Omit<Product, 'id' | 'ordersCount'>) => void;
  updateProduct: (id: string, patch: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  sendChatMessage: (chatId: string, text: string) => void;
  markChatRead: (chatId: string) => void;
  setMasterAutoReplyEnabled: (enabled: boolean) => void;
  setAutoReplyLanguage: (lang: ReplyLanguage) => void;
  toggleAutoReplyRule: (id: string) => void;
  updateAutoReplyRule: (id: string, title: string, triggerHint: string, text: string) => void;
  addCampaign: (campaign: Omit<Campaign, 'id'>) => void;
  updateSettings: (patch: Partial<BusinessSettings>) => void;
  markNotificationsRead: () => void;
  openCustomerInInbox: (customerId: string) => void;
  openOrderInOrders: (orderId: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [activeSection, setActiveSection] = useState<NavSection>('overview');
  const [globalSearch, setGlobalSearch] = useState('');
  const [selectedOrderId, setSelectedOrderId] = useState<string>('#BB1024');
  const [selectedChatId, setSelectedChatId] = useState<string>('ayesha');
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>('ayesha');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const pendingOrdersCount =
    9 +
    state.orders.filter(
      (o) => o.status !== 'Delivered' && o.status !== 'Cancelled'
    ).length;

  const unreadChatsCount = state.chats.reduce((sum, c) => sum + c.unreadCount, 0);
  const unreadNotificationsCount = state.notifications.filter((n) => !n.read).length;

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((order) =>
        order.id === orderId
          ? {
              ...order,
              status,
              timeline: [
                ...order.timeline,
                {
                  label: `Status updated to ${status}`,
                  time: 'Just now',
                  highlight: true,
                },
              ],
            }
          : order
      ),
    }));
  };

  const createOrder = (newOrderInput: Omit<Order, 'id' | 'timeline'> & { id?: string }): Order => {
    const nextNum = 1025 + Math.max(0, state.orders.length - INITIAL_ORDERS.length);
    const id = newOrderInput.id || `#BB${nextNum}`;
    const created: Order = {
      ...newOrderInput,
      id,
      timeline: [
        { label: 'Order Created in ChatKart', time: 'Just now', highlight: true },
      ],
    };

    setState((prev) => ({
      ...prev,
      orders: [created, ...prev.orders],
      notifications: [
        {
          id: `notif-${Date.now()}`,
          title: `New order ${id} from ${created.customerName}`,
          subtitle: `${created.product} • Rs. ${created.totalAmount.toLocaleString()}`,
          targetSection: 'orders',
          read: false,
        },
        ...prev.notifications,
      ],
    }));
    setSelectedOrderId(id);
    return created;
  };

  const createOrderFromChat = (chatId: string): Order | null => {
    const chat = state.chats.find((c) => c.id === chatId);
    if (!chat) return null;
    const nextNum = 1025 + Math.max(0, state.orders.length - INITIAL_ORDERS.length);
    const newId = `#BB${nextNum}`;
    const created: Order = {
      id: newId,
      customerId: chat.customerId,
      customerName: chat.name,
      phone: chat.phone,
      address:
        chat.customerId === 'ayesha'
          ? 'House 14-B, Street 7, DHA Phase 5, Lahore'
          : chat.customerId === 'fatima'
          ? 'Apartment 402, Clifton Block 2, Karachi'
          : 'Street 12, Sector F-7/2, Islamabad',
      product: chat.extraction.product,
      size: chat.extraction.size,
      flavour: 'Signature Bakery Recipe',
      qty: chat.extraction.qty,
      schedule: chat.extraction.delivery,
      deliveryDateIso: '2026-12-09',
      notes: chat.extraction.custom,
      paymentMethod: 'JazzCash',
      paymentStatus: 'Pending',
      totalAmount: chat.extraction.estimatedTotal,
      status: 'New',
      bookingType: 'WhatsApp Capture',
      timeline: [
        { label: 'Order Captured via WhatsApp', time: 'Just now', highlight: true },
      ],
    };

    setState((prev) => ({
      ...prev,
      orders: [created, ...prev.orders],
      chats: prev.chats.map((c) =>
        c.id === chatId
          ? {
              ...c,
              currentOrderId: newId,
              currentOrderStatusLabel: 'Captured (New Order)',
              unreadCount: 0,
            }
          : c
      ),
      notifications: [
        {
          id: `notif-${Date.now()}`,
          title: `Order ${newId} captured from WhatsApp`,
          subtitle: `${chat.name} • ${chat.extraction.product}`,
          targetSection: 'orders',
          read: false,
        },
        ...prev.notifications,
      ],
    }));
    setSelectedOrderId(newId);
    return created;
  };

  const addProduct = (productInput: Omit<Product, 'id' | 'ordersCount'>) => {
    const created: Product = {
      ...productInput,
      id: `prod-${Date.now()}`,
      ordersCount: 0,
      image: productInput.image || ASSETS.chocolateFudgeCake,
    };
    setState((prev) => ({
      ...prev,
      products: [created, ...prev.products],
    }));
  };

  const updateProduct = (id: string, patch: Partial<Product>) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  };

  const deleteProduct = (id: string) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
    }));
  };

  const sendChatMessage = (chatId: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setState((prev) => ({
      ...prev,
      chats: prev.chats.map((c) =>
        c.id === chatId
          ? {
              ...c,
              lastTime: 'Just now',
              unreadCount: 0,
              messages: [
                ...c.messages,
                {
                  id: `msg-${Date.now()}`,
                  sender: 'bakery',
                  text: trimmed,
                  time: 'Just now',
                  read: true,
                },
              ],
            }
          : c
      ),
    }));
  };

  const markChatRead = (chatId: string) => {
    setState((prev) => ({
      ...prev,
      chats: prev.chats.map((c) => (c.id === chatId ? { ...c, unreadCount: 0 } : c)),
    }));
  };

  const setMasterAutoReplyEnabled = (enabled: boolean) => {
    setState((prev) => ({ ...prev, masterAutoReplyEnabled: enabled }));
  };

  const setAutoReplyLanguage = (lang: ReplyLanguage) => {
    setState((prev) => ({ ...prev, autoReplyLanguage: lang }));
  };

  const toggleAutoReplyRule = (id: string) => {
    setState((prev) => ({
      ...prev,
      autoReplies: prev.autoReplies.map((r) =>
        r.id === id ? { ...r, enabled: !r.enabled } : r
      ),
    }));
  };

  const updateAutoReplyRule = (
    id: string,
    title: string,
    triggerHint: string,
    text: string
  ) => {
    setState((prev) => ({
      ...prev,
      autoReplies: prev.autoReplies.map((r) =>
        r.id === id
          ? {
              ...r,
              title,
              triggerHint,
              messages: {
                ...r.messages,
                [prev.autoReplyLanguage]: text,
              },
            }
          : r
      ),
    }));
  };

  const addCampaign = (campaignInput: Omit<Campaign, 'id'>) => {
    const created: Campaign = {
      ...campaignInput,
      id: `camp-${Date.now()}`,
    };
    setState((prev) => ({
      ...prev,
      campaigns: [created, ...prev.campaigns],
    }));
  };

  const updateSettings = (patch: Partial<BusinessSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...patch,
      },
    }));
  };

  const markNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const openCustomerInInbox = (customerId: string) => {
    const matchingChat = state.chats.find((c) => c.customerId === customerId);
    if (matchingChat) {
      setSelectedChatId(matchingChat.id);
    }
    setActiveSection('whatsapp-inbox');
  };

  const openOrderInOrders = (orderId: string) => {
    setSelectedOrderId(orderId);
    setActiveSection('orders');
  };

  return (
    <StoreContext.Provider
      value={{
        ...state,
        activeSection,
        setActiveSection,
        globalSearch,
        setGlobalSearch,
        selectedOrderId,
        setSelectedOrderId,
        selectedChatId,
        setSelectedChatId,
        selectedCustomerId,
        setSelectedCustomerId,
        pendingOrdersCount,
        unreadChatsCount,
        unreadNotificationsCount,
        updateOrderStatus,
        createOrder,
        createOrderFromChat,
        addProduct,
        updateProduct,
        deleteProduct,
        sendChatMessage,
        markChatRead,
        setMasterAutoReplyEnabled,
        setAutoReplyLanguage,
        toggleAutoReplyRule,
        updateAutoReplyRule,
        addCampaign,
        updateSettings,
        markNotificationsRead,
        openCustomerInInbox,
        openOrderInOrders,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
