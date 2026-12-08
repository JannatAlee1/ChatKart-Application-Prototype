import React, { useState } from 'react';
import { ASSETS } from '../data/initialData';
import { useStore } from '../context/StoreContext';
import { SafeImage } from '../components/SafeImage';
import { StatusBadge } from '../components/StatusBadge';

const WEEKLY_POINTS = [
  { day: 'Mon', x: 60, y: 132, amount: 'Rs. 2,100' },
  { day: 'Tue', x: 150, y: 112, amount: 'Rs. 3,150' },
  { day: 'Wed', x: 240, y: 120, amount: 'Rs. 2,750' },
  { day: 'Thu', x: 330, y: 85, amount: 'Rs. 4,200' },
  { day: 'Fri', x: 420, y: 72, amount: 'Rs. 4,900' },
  { day: 'Sat', x: 510, y: 48, amount: 'Rs. 6,100' },
  { day: 'Sun', x: 600, y: 38, amount: 'Rs. 6,850' },
];

export function OverviewPage() {
  const {
    orders,
    products,
    customers,
    pendingOrdersCount,
    settings,
    setActiveSection,
    openOrderInOrders,
  } = useStore();

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const extraOrdersCount = Math.max(0, orders.length - 4);
  const totalOrdersDisplay = 128 + extraOrdersCount;
  const extraRevenue = orders
    .slice(0, extraOrdersCount)
    .reduce((sum, o) => sum + o.totalAmount, 0);
  const totalRevenueDisplay = 85450 + extraRevenue;
  const totalCustomersDisplay = 96 + Math.max(0, customers.length - 4);

  const topProducts = [...products]
    .sort((a, b) => b.ordersCount - a.ordersCount)
    .slice(0, 3);

  const recentOrders = orders.slice(0, 5);

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Welcome Banner (Bakery Identity + Quick Actions) */}
      <section className="rounded-md bg-bakery-cream border border-bakery-beige p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-bakery-blush text-bakery-cocoa font-label text-label-md">
              {settings.category}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-label text-label-md ${
                settings.whatsappConnected
                  ? 'bg-light-tertiary-container text-light-on-tertiary-container'
                  : 'bg-light-error-container text-light-on-error-container'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  settings.whatsappConnected ? 'bg-whatsapp-green' : 'bg-light-error'
                }`}
                aria-hidden="true"
              />
              <span>
                {settings.whatsappConnected
                  ? 'WhatsApp Connected'
                  : 'WhatsApp Disconnected'}
              </span>
            </span>
          </div>
          <h1 className="font-headline text-headline-lg text-light-on-surface mt-1">
            Good morning, Sarah!
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Here&apos;s what&apos;s happening at {settings.businessName} today.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          <button
            type="button"
            onClick={() => setActiveSection('orders')}
            className="inline-flex items-center gap-gutter-sm px-4 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-chatkart-purple font-label text-label-lg shadow-sm transition-colors duration-150 cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              add
            </span>
            <span>Add New Order</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveSection('products-menu')}
            className="inline-flex items-center gap-gutter-sm px-4 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-secondary-container hover:text-light-on-secondary-container font-label text-label-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              cake
            </span>
            <span>Add Product</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveSection('marketing-offers')}
            className="inline-flex items-center gap-gutter-sm px-4 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-secondary-container hover:text-light-on-secondary-container font-label text-label-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              campaign
            </span>
            <span>Create Offer</span>
          </button>
        </div>
      </section>

      {/* Statistics Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
        <article className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-sm h-full">
          <header className="flex items-center justify-between gap-2">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Total Orders
            </span>
            <span className="w-9 h-9 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                shopping_bag
              </span>
            </span>
          </header>
          <div className="font-headline text-headline-lg text-light-on-surface tabular-nums">
            {totalOrdersDisplay}
          </div>
          <p className="font-body text-body-sm text-light-tertiary">+14% this month</p>
        </article>

        <article className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-sm h-full">
          <header className="flex items-center justify-between gap-2">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Pending Orders
            </span>
            <span className="w-9 h-9 rounded-full bg-warning-container text-on-warning-container flex items-center justify-center">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                schedule
              </span>
            </span>
          </header>
          <div className="font-headline text-headline-lg text-light-on-surface tabular-nums">
            {pendingOrdersCount}
          </div>
          <p className="font-body text-body-sm text-on-warning-container">
            4 due for evening delivery
          </p>
        </article>

        <article className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-sm h-full">
          <header className="flex items-center justify-between gap-2">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Total Revenue
            </span>
            <span className="w-9 h-9 rounded-full bg-light-tertiary-container text-light-on-tertiary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                payments
              </span>
            </span>
          </header>
          <div className="font-headline text-headline-lg text-light-on-surface tabular-nums">
            Rs. {totalRevenueDisplay.toLocaleString()}
          </div>
          <p className="font-body text-body-sm text-light-tertiary">+18.4% vs last week</p>
        </article>

        <article className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-sm h-full">
          <header className="flex items-center justify-between gap-2">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Total Customers
            </span>
            <span className="w-9 h-9 rounded-full bg-bakery-blush text-bakery-cocoa flex items-center justify-center">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                group
              </span>
            </span>
          </header>
          <div className="font-headline text-headline-lg text-light-on-surface tabular-nums">
            {totalCustomersDisplay}
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            54 repeat bakery buyers
          </p>
        </article>
      </section>

      {/* Weekly Sales Chart + Top Selling Products */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        {/* Weekly Sales Overview Line Chart */}
        <div className="lg:col-span-8 rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Weekly Sales Overview
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Revenue across custom cakes, brownies, and dessert boxes
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md tabular-nums">
              {hoveredIdx !== null
                ? `${WEEKLY_POINTS[hoveredIdx].day}: ${WEEKLY_POINTS[hoveredIdx].amount}`
                : 'This Week: Rs. 24,800'}
            </span>
          </div>

          <div className="w-full pt-2">
            <svg
              viewBox="0 0 640 210"
              className="w-full h-52"
              role="img"
              aria-label="Weekly sales line chart showing growth from Monday to Sunday"
            >
              <defs>
                <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6C4CE5" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#6C4CE5" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line
                x1="40"
                y1="30"
                x2="620"
                y2="30"
                stroke="#E2E4EC"
                strokeDasharray="4 4"
              />
              <line
                x1="40"
                y1="75"
                x2="620"
                y2="75"
                stroke="#E2E4EC"
                strokeDasharray="4 4"
              />
              <line
                x1="40"
                y1="120"
                x2="620"
                y2="120"
                stroke="#E2E4EC"
                strokeDasharray="4 4"
              />
              <line x1="40" y1="165" x2="620" y2="165" stroke="#E2E4EC" />

              <text x="8" y="34" fill="#484555" fontSize="11" fontFamily="Spline Sans Mono">
                8k
              </text>
              <text x="8" y="79" fill="#484555" fontSize="11" fontFamily="Spline Sans Mono">
                6k
              </text>
              <text x="8" y="124" fill="#484555" fontSize="11" fontFamily="Spline Sans Mono">
                4k
              </text>
              <text x="8" y="169" fill="#484555" fontSize="11" fontFamily="Spline Sans Mono">
                0
              </text>

              <path
                d="M60 132 L150 112 L240 120 L330 85 L420 72 L510 48 L600 38 L600 165 L60 165 Z"
                fill="url(#salesFill)"
              />
              <path
                d="M60 132 L150 112 L240 120 L330 85 L420 72 L510 48 L600 38"
                fill="none"
                stroke="#6C4CE5"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {WEEKLY_POINTS.map((pt, idx) => {
                const isSunday = pt.day === 'Sun';
                const isHovered = hoveredIdx === idx;
                return (
                  <g
                    key={pt.day}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                  >
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isHovered ? 7 : isSunday ? 5.5 : 4.5}
                      fill={isSunday ? '#25B86A' : '#FFFFFF'}
                      stroke={isSunday ? '#FFFFFF' : '#6C4CE5'}
                      strokeWidth={isSunday ? 2 : 2.5}
                    />
                    <text
                      x={pt.x - 12}
                      y="190"
                      fill={isSunday || isHovered ? '#20243A' : '#484555'}
                      fontSize="12"
                      fontWeight={isSunday || isHovered ? '600' : '400'}
                      fontFamily="Instrument Sans"
                    >
                      {pt.day}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Top-Selling Bakery Products */}
        <div className="lg:col-span-4 rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Top-Selling Products
            </h2>
            <button
              type="button"
              onClick={() => setActiveSection('products-menu')}
              className="font-label text-label-md text-light-primary hover:underline cursor-pointer"
            >
              View Menu
            </button>
          </div>
          <div className="flex flex-col gap-3">
            {topProducts.map((prod, idx) => (
              <div
                key={prod.id}
                onClick={() => setActiveSection('products-menu')}
                className={`flex items-center justify-between gap-3 p-2.5 rounded border cursor-pointer transition-colors ${
                  idx === 0
                    ? 'bg-bakery-cream border-bakery-beige hover:border-light-primary/50'
                    : 'bg-light-surface-container-low border-light-outline-variant hover:border-light-primary/40'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <SafeImage
                    src={prod.image}
                    alt={prod.name}
                    className="w-12 h-12 rounded object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="font-label text-label-lg text-light-on-surface truncate">
                      {prod.name}
                    </div>
                    <div className="font-body text-body-sm text-light-on-surface-variant">
                      {prod.ordersCount} orders
                    </div>
                  </div>
                </div>
                <span className="font-label text-label-md text-light-primary tabular-nums shrink-0">
                  Rs. {prod.price.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Orders Table + Recent Customer Activity */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        <div className="lg:col-span-8 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm overflow-hidden flex flex-col">
          <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant flex items-center justify-between">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Recent Orders
            </h2>
            <button
              type="button"
              onClick={() => setActiveSection('orders')}
              className="font-label text-label-md text-light-primary hover:underline cursor-pointer"
            >
              Manage All Orders
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                <tr>
                  <th
                    scope="col"
                    className="px-4 py-3 font-label text-label-md text-light-on-surface-variant"
                  >
                    Order ID
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-label text-label-md text-light-on-surface-variant"
                  >
                    Customer
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-label text-label-md text-light-on-surface-variant"
                  >
                    Bakery Item
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-label text-label-md text-light-on-surface-variant"
                  >
                    Amount
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-label text-label-md text-light-on-surface-variant"
                  >
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    onClick={() => openOrderInOrders(order.id)}
                    className="hover:bg-light-surface-container-low cursor-pointer transition-colors"
                  >
                    <td className="px-4 py-3.5 font-mono text-mono-md text-light-primary">
                      {order.id}
                    </td>
                    <td className="px-4 py-3.5 font-body text-body-md text-light-on-surface">
                      {order.customerName}
                    </td>
                    <td className="px-4 py-3.5 font-body text-body-md text-light-on-surface-variant">
                      {order.product}
                    </td>
                    <td className="px-4 py-3.5 font-label text-label-lg text-light-on-surface tabular-nums">
                      Rs. {order.totalAmount.toLocaleString()}
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={order.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Customer Activity */}
        <div className="lg:col-span-4 rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Customer Activity
            </h2>
            <button
              type="button"
              onClick={() => setActiveSection('whatsapp-inbox')}
              className="font-label text-label-md text-light-tertiary hover:underline cursor-pointer"
            >
              Open Inbox
            </button>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex items-start gap-3">
              <SafeImage
                src={ASSETS.avatarAyesha}
                alt="Ayesha Khan"
                fallbackIcon=""
                fallbackText="AK"
                className="w-9 h-9 rounded-full object-cover shrink-0"
              />
              <div className="min-w-0">
                <p className="font-body text-body-md text-light-on-surface">
                  <span className="font-label text-label-lg">Ayesha Khan</span> asked
                  about a 2 lb chocolate birthday cake on WhatsApp.
                </p>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  2 mins ago · Auto-reply sent
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <SafeImage
                src={ASSETS.avatarFatima}
                alt="Fatima Ali"
                fallbackIcon=""
                fallbackText="FA"
                className="w-9 h-9 rounded-full object-cover shrink-0"
              />
              <div className="min-w-0">
                <p className="font-body text-body-md text-light-on-surface">
                  <span className="font-label text-label-lg">Fatima Ali</span> paid Rs.
                  1,200 via Easypaisa for #BB1023.
                </p>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  25 mins ago · Verified
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <SafeImage
                src={ASSETS.avatarHira}
                alt="Hira Ahmed"
                fallbackIcon=""
                fallbackText="HA"
                className="w-9 h-9 rounded-full object-cover shrink-0"
              />
              <div className="min-w-0">
                <p className="font-body text-body-md text-light-on-surface text-balance">
                  <span className="font-label text-label-lg">Hira Ahmed</span> requested
                  &quot;Happy Birthday Zara&quot; on her Red Velvet Box.
                </p>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  1 hour ago · Preparing
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
