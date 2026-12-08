import React from 'react';
import { useStore } from '../context/StoreContext';
import { CustomerTag } from '../types';
import { SafeImage } from '../components/SafeImage';

function getTagBadgeClass(tag: CustomerTag) {
  if (tag === 'VIP Customer') {
    return 'bg-light-secondary-container text-light-on-secondary-container';
  }
  if (tag === 'Repeat Buyer') {
    return 'bg-light-tertiary-container text-light-on-tertiary-container';
  }
  return 'bg-bakery-blush text-bakery-cocoa';
}

export function CustomersPage() {
  const {
    customers,
    selectedCustomerId,
    setSelectedCustomerId,
    openCustomerInInbox,
    openOrderInOrders,
    globalSearch,
  } = useStore();

  const q = globalSearch.trim().toLowerCase();
  const filteredCustomers = customers.filter(
    (c) =>
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.phone.toLowerCase().includes(q) ||
      c.tag.toLowerCase().includes(q)
  );

  const activeCustomer =
    customers.find((c) => c.id === selectedCustomerId) ||
    filteredCustomers[0] ||
    customers[0];

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div>
        <h1 className="font-headline text-headline-lg text-light-on-surface">
          Customers &amp; CRM
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Every WhatsApp buyer automatically saved with order history and cake preferences.
        </p>
      </div>

      {/* CRM Statistics */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4 shadow-sm">
          <div className="font-body text-body-sm text-light-on-surface-variant">
            Total Customers
          </div>
          <div className="font-headline text-headline-lg text-light-on-surface tabular-nums mt-1">
            {96 + Math.max(0, customers.length - 4)}
          </div>
        </div>
        <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4 shadow-sm">
          <div className="font-body text-body-sm text-light-on-surface-variant">
            New Customers
          </div>
          <div className="font-headline text-headline-lg text-light-primary tabular-nums mt-1">
            18
          </div>
        </div>
        <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4 shadow-sm">
          <div className="font-body text-body-sm text-light-on-surface-variant">
            Repeat Customers
          </div>
          <div className="font-headline text-headline-lg text-light-tertiary tabular-nums mt-1">
            54
          </div>
        </div>
        <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4 shadow-sm">
          <div className="font-body text-body-sm text-light-on-surface-variant">
            VIP Customers
          </div>
          <div className="font-headline text-headline-lg text-bakery-cocoa tabular-nums mt-1">
            12
          </div>
        </div>
      </section>

      {/* Customer Table + Profile Details */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg items-start">
        <div className="xl:col-span-7 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                <tr>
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
                    Orders
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-label text-label-md text-light-on-surface-variant"
                  >
                    Total Spending
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-label text-label-md text-light-on-surface-variant"
                  >
                    Last Purchase
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-label text-label-md text-light-on-surface-variant"
                  >
                    Tag
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {filteredCustomers.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-10 text-center font-body text-body-md text-light-on-surface-variant"
                    >
                      No customers match your search.
                    </td>
                  </tr>
                ) : (
                  filteredCustomers.map((customer) => {
                    const isSelected = activeCustomer?.id === customer.id;
                    return (
                      <tr
                        key={customer.id}
                        onClick={() => setSelectedCustomerId(customer.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-light-secondary-container/40 hover:bg-light-secondary-container/50'
                            : 'hover:bg-light-surface-container-low'
                        }`}
                      >
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-2.5">
                            <SafeImage
                              src={customer.avatar}
                              alt={customer.name}
                              fallbackIcon=""
                              fallbackText={customer.name}
                              className="w-9 h-9 rounded-full object-cover shrink-0"
                            />
                            <div>
                              <div className="font-label text-label-lg text-light-on-surface">
                                {customer.name}
                              </div>
                              <div className="font-mono text-mono-md text-light-on-surface-variant">
                                {customer.phone}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5 font-body text-body-md tabular-nums">
                          {customer.ordersCount}
                        </td>
                        <td className="px-4 py-3.5 font-label text-label-lg tabular-nums whitespace-nowrap">
                          Rs. {customer.totalSpending.toLocaleString()}
                        </td>
                        <td className="px-4 py-3.5 font-body text-body-sm text-light-on-surface-variant whitespace-nowrap">
                          {customer.lastPurchase}
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`px-2.5 py-0.5 rounded-full font-label text-label-md whitespace-nowrap ${getTagBadgeClass(
                              customer.tag
                            )}`}
                          >
                            {customer.tag}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Customer Profile Details */}
        {activeCustomer && (
          <aside className="xl:col-span-5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-light-outline-variant">
              <div className="flex items-center gap-3 min-w-0">
                <SafeImage
                  src={activeCustomer.avatar}
                  alt={activeCustomer.name}
                  fallbackIcon=""
                  fallbackText={activeCustomer.name}
                  className="w-14 h-14 rounded-full object-cover shrink-0"
                />
                <div className="min-w-0">
                  <h2 className="font-headline text-title-lg text-light-on-surface truncate">
                    {activeCustomer.name}
                  </h2>
                  <p className="font-mono text-mono-md text-light-on-surface-variant">
                    {activeCustomer.phone}
                  </p>
                  <span
                    className={`mt-1 inline-block px-2.5 py-0.5 rounded-full font-label text-label-md ${getTagBadgeClass(
                      activeCustomer.tag
                    )}`}
                  >
                    {activeCustomer.tag}
                  </span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="font-body text-body-sm text-light-on-surface-variant">
                  Total Spending
                </div>
                <div className="font-headline text-title-lg text-light-primary tabular-nums">
                  Rs. {activeCustomer.totalSpending.toLocaleString()}
                </div>
              </div>
            </div>

            <div>
              <div className="font-label text-label-md text-light-on-surface-variant mb-1.5">
                Favourite Bakery Products
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeCustomer.favourites.map((fav) => (
                  <span
                    key={fav}
                    className="px-2.5 py-1 rounded bg-bakery-cream border border-bakery-beige font-label text-label-md text-bakery-cocoa"
                  >
                    {fav}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="font-label text-label-md text-light-on-surface-variant mb-1.5">
                Previous Cake Customization Preferences
              </div>
              <p className="p-3 rounded bg-bakery-cream border border-bakery-beige font-body text-body-sm text-light-on-surface">
                {activeCustomer.preferences}
              </p>
            </div>

            <div>
              <div className="font-label text-label-md text-light-on-surface-variant mb-1.5">
                Order History
              </div>
              <div className="flex flex-col gap-2 text-body-sm">
                {activeCustomer.orderHistory.map((ord) => (
                  <button
                    key={ord.orderId}
                    type="button"
                    onClick={() => openOrderInOrders(ord.orderId)}
                    className="w-full p-2.5 rounded bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary/40 flex justify-between text-left cursor-pointer transition-colors"
                  >
                    <span>
                      <strong className="font-mono text-light-primary">
                        {ord.orderId}
                      </strong>{' '}
                      · {ord.item}
                    </span>
                    <span className="font-label tabular-nums">
                      Rs. {ord.price.toLocaleString()}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => openCustomerInInbox(activeCustomer.id)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-tertiary text-light-on-tertiary hover:opacity-95 font-label text-label-lg cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chat
              </span>
              <span>Send WhatsApp Message</span>
            </button>
          </aside>
        )}
      </div>
    </div>
  );
}
