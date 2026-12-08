import React, { useState } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { OverviewPage } from './pages/OverviewPage';
import { OrdersPage } from './pages/OrdersPage';
import { WhatsAppInboxPage } from './pages/WhatsAppInboxPage';
import { ProductsMenuPage } from './pages/ProductsMenuPage';
import { CustomersPage } from './pages/CustomersPage';
import { AutoRepliesPage } from './pages/AutoRepliesPage';
import { MarketingOffersPage } from './pages/MarketingOffersPage';
import { SalesReportsPage } from './pages/SalesReportsPage';
import { SettingsPage } from './pages/SettingsPage';

function DashboardShell() {
  const { activeSection } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderSection = () => {
    switch (activeSection) {
      case 'overview':
        return <OverviewPage />;
      case 'orders':
        return <OrdersPage />;
      case 'whatsapp-inbox':
        return <WhatsAppInboxPage />;
      case 'products-menu':
        return <ProductsMenuPage />;
      case 'customers':
        return <CustomersPage />;
      case 'auto-replies':
        return <AutoRepliesPage />;
      case 'marketing-offers':
        return <MarketingOffersPage />;
      case 'sales-reports':
        return <SalesReportsPage />;
      case 'settings':
        return <SettingsPage />;
    }
  };

  return (
    <div className="min-h-screen flex bg-light-surface text-light-on-surface font-body">
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />
      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar onOpenMobileMenu={() => setMobileMenuOpen(true)} />
        <main className="flex-1 p-gutter-lg">{renderSection()}</main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <DashboardShell />
    </StoreProvider>
  );
}
