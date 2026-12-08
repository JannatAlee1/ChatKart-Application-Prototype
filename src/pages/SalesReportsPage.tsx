import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';

type PeriodKey = 'Weekly' | 'Monthly' | 'Custom Range';

const PERIOD_DATA: Record<
  PeriodKey,
  {
    revenue: string;
    orders: string;
    aov: string;
    repeatRate: string;
    peakLabel: string;
    bars: { label: string; height: number; y: number; fill: string; bold?: boolean }[];
  }
> = {
  Weekly: {
    revenue: 'Rs. 85,450',
    orders: '128',
    aov: 'Rs. 2,150',
    repeatRate: '56.2%',
    peakLabel: 'Peak: Saturday & Sunday',
    bars: [
      { label: 'Mon', height: 60, y: 105, fill: '#F1EDFF' },
      { label: 'Tue', height: 75, y: 90, fill: '#F1EDFF' },
      { label: 'Wed', height: 67, y: 98, fill: '#F1EDFF' },
      { label: 'Thu', height: 100, y: 65, fill: '#6C4CE5' },
      { label: 'Fri', height: 110, y: 55, fill: '#6C4CE5' },
      { label: 'Sat', height: 133, y: 32, fill: '#25B86A', bold: true },
      { label: 'Sun', height: 123, y: 42, fill: '#25B86A', bold: true },
    ],
  },
  Monthly: {
    revenue: 'Rs. 312,900',
    orders: '462',
    aov: 'Rs. 2,280',
    repeatRate: '61.5%',
    peakLabel: 'Peak: Week 3 & Week 4',
    bars: [
      { label: 'W1', height: 72, y: 93, fill: '#F1EDFF' },
      { label: 'W2', height: 88, y: 77, fill: '#6C4CE5' },
      { label: 'W3', height: 126, y: 39, fill: '#25B86A', bold: true },
      { label: 'W4', height: 136, y: 29, fill: '#25B86A', bold: true },
      { label: 'W5', height: 95, y: 70, fill: '#6C4CE5' },
      { label: 'W6', height: 108, y: 57, fill: '#6C4CE5' },
      { label: 'W7', height: 118, y: 47, fill: '#25B86A' },
    ],
  },
  'Custom Range': {
    revenue: 'Rs. 142,600',
    orders: '214',
    aov: 'Rs. 2,190',
    repeatRate: '58.0%',
    peakLabel: 'Peak: Weekend Slots',
    bars: [
      { label: 'Mon', height: 68, y: 97, fill: '#F1EDFF' },
      { label: 'Tue', height: 82, y: 83, fill: '#F1EDFF' },
      { label: 'Wed', height: 92, y: 73, fill: '#6C4CE5' },
      { label: 'Thu', height: 105, y: 60, fill: '#6C4CE5' },
      { label: 'Fri', height: 115, y: 50, fill: '#6C4CE5' },
      { label: 'Sat', height: 135, y: 30, fill: '#25B86A', bold: true },
      { label: 'Sun', height: 128, y: 37, fill: '#25B86A', bold: true },
    ],
  },
};

export function SalesReportsPage() {
  const { settings, products, customers } = useStore();
  const [period, setPeriod] = useState<PeriodKey>('Weekly');
  const [startDate, setStartDate] = useState('2026-12-01');

  const data = PERIOD_DATA[period];
  const topProducts = [...products]
    .sort((a, b) => b.ordersCount * b.price - a.ordersCount * a.price)
    .slice(0, 3);
  const topCustomers = [...customers]
    .sort((a, b) => b.totalSpending - a.totalSpending)
    .slice(0, 2);

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Sales Reports &amp; Analytics
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Clear financial insights for {settings.businessName}.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 rounded bg-light-surface-container-lowest border border-light-outline-variant">
            {(['Weekly', 'Monthly', 'Custom Range'] as PeriodKey[]).map((p) => {
              const active = period === p;
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPeriod(p)}
                  className={`px-3 py-1.5 rounded font-label text-label-md cursor-pointer whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-light-secondary-container text-light-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {p}
                </button>
              );
            })}
          </div>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            aria-label="Start date"
            className="px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-sm"
          />
        </div>
      </div>

      {/* 4 Summary Metrics */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4 shadow-sm">
          <div className="font-body text-body-sm text-light-on-surface-variant">
            Total Revenue
          </div>
          <div className="font-headline text-headline-lg text-light-on-surface tabular-nums mt-1">
            {data.revenue}
          </div>
          <div className="font-body text-body-sm text-light-tertiary mt-0.5">
            +18.4% vs previous period
          </div>
        </div>
        <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4 shadow-sm">
          <div className="font-body text-body-sm text-light-on-surface-variant">
            Total Orders
          </div>
          <div className="font-headline text-headline-lg text-light-on-surface tabular-nums mt-1">
            {data.orders}
          </div>
          <div className="font-body text-body-sm text-light-primary mt-0.5">
            92% via WhatsApp
          </div>
        </div>
        <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4 shadow-sm">
          <div className="font-body text-body-sm text-light-on-surface-variant">
            Average Order Value
          </div>
          <div className="font-headline text-headline-lg text-light-on-surface tabular-nums mt-1">
            {data.aov}
          </div>
          <div className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
            Driven by custom cakes
          </div>
        </div>
        <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4 shadow-sm">
          <div className="font-body text-body-sm text-light-on-surface-variant">
            Repeat Customer Rate
          </div>
          <div className="font-headline text-headline-lg text-light-tertiary tabular-nums mt-1">
            {data.repeatRate}
          </div>
          <div className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
            54 of 96 customers
          </div>
        </div>
      </section>

      {/* Charts Row: Weekly Revenue + Order Status Distribution */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
        <div className="lg:col-span-7 rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Weekly &amp; Monthly Revenue
            </h2>
            <span className="font-label text-label-md text-light-primary">
              {data.peakLabel}
            </span>
          </div>
          <svg
            viewBox="0 0 560 200"
            className="w-full h-48"
            role="img"
            aria-label="Weekly revenue bar chart"
          >
            <line x1="35" y1="165" x2="540" y2="165" stroke="#E2E4EC" />
            {data.bars.map((bar, idx) => {
              const x = 55 + idx * 70;
              return (
                <g key={bar.label}>
                  <rect
                    x={x}
                    y={bar.y}
                    width="42"
                    height={bar.height}
                    rx="6"
                    fill={bar.fill}
                  />
                  <text
                    x={x + 9}
                    y="185"
                    fill={bar.bold ? '#20243A' : '#484555'}
                    fontSize="12"
                    fontWeight={bar.bold ? '600' : '400'}
                    fontFamily="Instrument Sans"
                  >
                    {bar.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="lg:col-span-5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-4">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Order Status Distribution
          </h2>
          <div className="flex flex-col gap-3">
            <div>
              <div className="flex justify-between font-body text-body-sm mb-1">
                <span>Delivered</span>
                <span className="font-label tabular-nums">94 (73%)</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-light-surface-container-low overflow-hidden">
                <div className="h-full bg-whatsapp-green w-3/4 rounded-full" />
              </div>
            </div>
            <div>
              <div className="flex justify-between font-body text-body-sm mb-1">
                <span>Preparing / Confirmed</span>
                <span className="font-label tabular-nums">22 (17%)</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-light-surface-container-low overflow-hidden">
                <div className="h-full bg-chatkart-purple w-1/5 rounded-full" />
              </div>
            </div>
            <div>
              <div className="flex justify-between font-body text-body-sm mb-1">
                <span>Ready for Pickup</span>
                <span className="font-label tabular-nums">8 (6%)</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-light-surface-container-low overflow-hidden">
                <div className="h-full bg-warning w-1/12 rounded-full" />
              </div>
            </div>
            <div>
              <div className="flex justify-between font-body text-body-sm mb-1">
                <span>Cancelled</span>
                <span className="font-label tabular-nums">4 (3%)</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-light-surface-container-low overflow-hidden">
                <div className="h-full bg-light-error w-4 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Best-Selling Products + Top Customers & Business Insights */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
        <div className="lg:col-span-6 rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-3">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Best-Selling Bakery Products
          </h2>
          <div className="flex flex-col gap-2.5">
            {topProducts.map((p, idx) => (
              <div
                key={p.id}
                className={`flex items-center justify-between p-3 rounded border ${
                  idx === 0
                    ? 'bg-bakery-cream border-bakery-beige'
                    : 'bg-light-surface-container-low border-light-outline-variant'
                }`}
              >
                <span className="font-label text-label-lg">
                  {idx + 1}. {p.name}
                </span>
                <span className="font-mono text-mono-md text-light-primary tabular-nums">
                  Rs. {(p.ordersCount * p.price).toLocaleString()} ({p.ordersCount} sold)
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-3">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Top Customers &amp; Business Insights
          </h2>
          <div className="flex flex-col gap-2.5">
            {topCustomers.map((c) => (
              <div
                key={c.id}
                className="flex items-center justify-between p-3 rounded bg-light-surface-container-low border border-light-outline-variant"
              >
                <span className="font-label text-label-lg">
                  {c.name} ({c.tag === 'VIP Customer' ? 'VIP' : 'Repeat'} ·{' '}
                  {c.ordersCount} Orders)
                </span>
                <span className="font-label text-label-lg text-light-primary tabular-nums">
                  Rs. {c.totalSpending.toLocaleString()}
                </span>
              </div>
            ))}
            <div className="p-3 rounded bg-light-secondary-container text-light-on-secondary-container font-body text-body-sm">
              <strong>Insight:</strong> Custom birthday cakes booked 24h in advance
              generate 62% of your weekend revenue. Consider promoting Friday cake slots
              on Thursday evenings.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
