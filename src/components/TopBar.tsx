import React, { useEffect, useRef, useState } from 'react';
import { ASSETS } from '../data/initialData';
import { useStore } from '../context/StoreContext';
import { NavSection } from '../types';
import { SafeImage } from './SafeImage';

interface TopBarProps {
  onOpenMobileMenu: () => void;
}

const SEARCH_PLACEHOLDERS: Record<NavSection, string> = {
  overview: 'Search orders, customers, or bakery items...',
  orders: 'Search orders, customers, or bakery items...',
  'whatsapp-inbox': 'Search orders, customers, or bakery items...',
  'products-menu': 'Search cakes, brownies, cookies, or donuts...',
  customers: 'Search customers by name or WhatsApp number...',
  'auto-replies': 'Search automation rules...',
  'marketing-offers': 'Search campaigns or offers...',
  'sales-reports': 'Search sales metrics or products...',
  settings: 'Search settings...',
};

export function TopBar({ onOpenMobileMenu }: TopBarProps) {
  const {
    activeSection,
    setActiveSection,
    globalSearch,
    setGlobalSearch,
    notifications,
    unreadNotificationsCount,
    markNotificationsRead,
    settings,
    orders,
    customers,
    products,
    openOrderInOrders,
    setSelectedCustomerId,
  } = useStore();

  const [notifOpen, setNotifOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const query = globalSearch.trim().toLowerCase();
  const matchedOrders = query
    ? orders
        .filter(
          (o) =>
            o.id.toLowerCase().includes(query) ||
            o.customerName.toLowerCase().includes(query) ||
            o.product.toLowerCase().includes(query)
        )
        .slice(0, 3)
    : [];
  const matchedCustomers = query
    ? customers
        .filter(
          (c) =>
            c.name.toLowerCase().includes(query) ||
            c.phone.toLowerCase().includes(query)
        )
        .slice(0, 3)
    : [];
  const matchedProducts = query
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query)
        )
        .slice(0, 3)
    : [];
  const hasQuickResults =
    matchedOrders.length > 0 ||
    matchedCustomers.length > 0 ||
    matchedProducts.length > 0;

  return (
    <header className="h-16 bg-light-surface-container-lowest border-b border-light-outline-variant px-4 sm:px-6 flex items-center justify-between gap-4 sticky top-0 z-20">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden w-9 h-9 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant flex items-center justify-center shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            menu
          </span>
        </button>

        <div ref={searchRef} className="relative w-full max-w-md">
          <span
            className="material-symbols-outlined text-title-md text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          >
            search
          </span>
          <input
            type="search"
            value={globalSearch}
            onFocus={() => setSearchFocused(true)}
            onChange={(e) => {
              setGlobalSearch(e.target.value);
              setSearchFocused(true);
            }}
            placeholder={SEARCH_PLACEHOLDERS[activeSection]}
            aria-label="Global Search"
            className="w-full pl-10 pr-4 py-2 rounded bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus:border-light-primary"
          />

          {searchFocused && query.length > 0 && (
            <div className="absolute left-0 right-0 mt-2 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-lg p-2 z-40 max-h-80 overflow-y-auto">
              {!hasQuickResults ? (
                <div className="p-3 text-body-sm text-light-on-surface-variant text-center">
                  No matching orders, customers, or bakery items found.
                </div>
              ) : (
                <div className="flex flex-col gap-1">
                  {matchedOrders.map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => {
                        openOrderInOrders(o.id);
                        setSearchFocused(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded hover:bg-light-surface-container-low flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <span className="font-mono text-mono-md text-light-primary mr-2">
                          {o.id}
                        </span>
                        <span className="font-label text-label-md text-light-on-surface">
                          {o.customerName} — {o.product}
                        </span>
                      </div>
                      <span className="text-body-sm text-light-on-surface-variant shrink-0">
                        Order
                      </span>
                    </button>
                  ))}
                  {matchedCustomers.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setSelectedCustomerId(c.id);
                        setActiveSection('customers');
                        setSearchFocused(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded hover:bg-light-surface-container-low flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <span className="font-label text-label-md text-light-on-surface">
                          {c.name}
                        </span>
                        <span className="font-mono text-body-sm text-light-on-surface-variant ml-2">
                          {c.phone}
                        </span>
                      </div>
                      <span className="text-body-sm text-light-on-surface-variant shrink-0">
                        Customer
                      </span>
                    </button>
                  ))}
                  {matchedProducts.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setActiveSection('products-menu');
                        setSearchFocused(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded hover:bg-light-surface-container-low flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <span className="font-label text-label-md text-light-on-surface">
                          {p.name}
                        </span>
                        <span className="text-body-sm text-light-primary ml-2 tabular-nums">
                          Rs. {p.price.toLocaleString()}
                        </span>
                      </div>
                      <span className="text-body-sm text-light-on-surface-variant shrink-0">
                        Product
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={() => setActiveSection('settings')}
          className={`hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-label text-label-md whitespace-nowrap cursor-pointer ${
            settings.whatsappConnected
              ? 'bg-light-tertiary-container text-light-on-tertiary-container'
              : 'bg-light-error-container text-light-on-error-container'
          }`}
        >
          <span
            className={`w-2 h-2 rounded-full ${
              settings.whatsappConnected ? 'bg-whatsapp-green' : 'bg-light-error'
            }`}
            aria-hidden="true"
          />
          <span>
            {settings.whatsappConnected ? 'WhatsApp Connected' : 'WhatsApp Disconnected'}
          </span>
        </button>

        {/* Notification Bell + Dropdown */}
        <div ref={notifRef} className="relative">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setNotifOpen((o) => !o);
            }}
            aria-label="Notifications"
            className="relative w-9 h-9 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              notifications
            </span>
            {unreadNotificationsCount > 0 && (
              <span
                className="w-2 h-2 rounded-full bg-light-primary absolute top-1.5 right-1.5"
                aria-hidden="true"
              />
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-lg p-3 z-30">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-light-outline-variant">
                <span className="font-title text-title-md text-light-on-surface">
                  Notifications
                </span>
                <button
                  type="button"
                  onClick={markNotificationsRead}
                  className="font-label text-label-md text-light-primary hover:underline cursor-pointer"
                >
                  {unreadNotificationsCount > 0
                    ? `${unreadNotificationsCount} New · Mark read`
                    : 'All read'}
                </button>
              </div>
              <div className="flex flex-col gap-2 max-h-72 overflow-y-auto">
                {notifications.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => {
                      setActiveSection(n.targetSection);
                      setNotifOpen(false);
                    }}
                    className={`w-full text-left p-2 rounded hover:bg-light-surface-container-low flex flex-col gap-0.5 cursor-pointer ${
                      n.read ? 'opacity-70' : 'bg-light-secondary-container/25'
                    }`}
                  >
                    <span className="font-label text-label-md text-light-on-surface">
                      {n.title}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {n.subtitle}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2.5 pl-2 border-l border-light-outline-variant">
          <SafeImage
            src={ASSETS.avatarSarah}
            alt="Sarah avatar"
            fallbackIcon=""
            fallbackText="SA"
            className="w-9 h-9 rounded-full object-cover border border-light-outline-variant shrink-0"
          />
          <div className="hidden sm:block">
            <div className="font-label text-label-md text-light-on-surface leading-tight">
              Sarah
            </div>
            <div className="font-body text-body-sm text-light-on-surface-variant leading-tight">
              Owner
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
