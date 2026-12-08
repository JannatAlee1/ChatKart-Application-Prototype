import React from 'react';
import { ASSETS } from '../data/initialData';
import { useStore } from '../context/StoreContext';
import { NavSection } from '../types';
import { SafeImage } from './SafeImage';

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: {
  id: NavSection;
  label: string;
  icon: string;
}[] = [
  { id: 'overview', label: 'Overview', icon: 'dashboard' },
  { id: 'orders', label: 'Orders', icon: 'shopping_bag' },
  { id: 'whatsapp-inbox', label: 'WhatsApp Inbox', icon: 'chat' },
  { id: 'products-menu', label: 'Products & Menu', icon: 'cake' },
  { id: 'customers', label: 'Customers', icon: 'group' },
  { id: 'auto-replies', label: 'Auto Replies', icon: 'smart_toy' },
  { id: 'marketing-offers', label: 'Marketing & Offers', icon: 'campaign' },
  { id: 'sales-reports', label: 'Sales Reports', icon: 'bar_chart' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
];

export function Sidebar({ mobileOpen, onCloseMobile }: SidebarProps) {
  const {
    activeSection,
    setActiveSection,
    pendingOrdersCount,
    unreadChatsCount,
    settings,
  } = useStore();

  const handleNavigate = (section: NavSection) => {
    setActiveSection(section);
    onCloseMobile();
  };

  const sidebarContent = (
    <aside className="w-64 shrink-0 bg-light-surface-container-lowest border-r border-light-outline-variant flex flex-col justify-between min-h-screen">
      <div>
        {/* ChatKart Brand Header */}
        <div className="h-16 px-5 flex items-center justify-between gap-3 border-b border-light-outline-variant">
          <div className="flex items-center gap-3 min-w-0">
            <SafeImage
              src={ASSETS.logo}
              alt="ChatKart Logo"
              fallbackIcon="storefront"
              className="w-9 h-9 rounded object-contain bg-light-surface-container-lowest border border-light-outline-variant p-0.5 shrink-0"
            />
            <div className="min-w-0">
              <div className="font-headline text-title-md text-light-on-surface leading-tight truncate">
                ChatKart
              </div>
              <div className="font-body text-body-sm text-light-on-surface-variant truncate">
                Your Business, Organized
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="lg:hidden w-8 h-8 rounded border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Primary Navigation */}
        <nav className="p-3 flex flex-col gap-1" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded font-label text-label-lg transition-colors duration-150 cursor-pointer text-left ${
                  isActive
                    ? 'bg-light-secondary-container text-light-primary'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
                }`}
              >
                <span className="flex items-center gap-3 whitespace-nowrap">
                  <span
                    className="material-symbols-outlined text-title-md"
                    style={
                      isActive
                        ? { fontVariationSettings: "'FILL' 1" }
                        : undefined
                    }
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </span>

                {item.id === 'orders' && (
                  <span className="px-2 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-md tabular-nums">
                    {pendingOrdersCount}
                  </span>
                )}

                {item.id === 'whatsapp-inbox' && unreadChatsCount > 0 && (
                  <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-md tabular-nums">
                    {unreadChatsCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Sidebar: Help & Seller Profile */}
      <div className="p-3 border-t border-light-outline-variant flex flex-col gap-2">
        <button
          type="button"
          onClick={() => handleNavigate('settings')}
          className="w-full flex items-center gap-3 px-3 py-2 rounded text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface font-label text-label-md transition-colors duration-150 cursor-pointer text-left"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            help
          </span>
          <span>Help &amp; Support</span>
        </button>

        <div className="p-3 rounded-md bg-bakery-cream border border-bakery-beige flex items-center gap-3">
          <SafeImage
            src={ASSETS.avatarSarah}
            alt="Sarah"
            fallbackIcon=""
            fallbackText="SA"
            className="w-10 h-10 rounded-full object-cover border border-bakery-beige shrink-0"
          />
          <div className="min-w-0">
            <div className="font-label text-label-md text-light-on-surface truncate">
              {settings.businessName}
            </div>
            <div className="mt-0.5 inline-flex items-center px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
              {settings.planName}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <div className="hidden lg:block sticky top-0 h-screen overflow-y-auto shrink-0">
        {sidebarContent}
      </div>

      {/* Mobile Drawer Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-dark-navy/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full overflow-y-auto">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
