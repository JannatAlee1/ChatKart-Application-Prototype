import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { OrderStatus } from '../types';
import { StatusBadge } from '../components/StatusBadge';

const STATUS_TABS: ('All' | OrderStatus)[] = [
  'All',
  'New',
  'Confirmed',
  'Preparing',
  'Ready for Pickup',
  'Out for Delivery',
  'Delivered',
  'Cancelled',
];

export function OrdersPage() {
  const {
    orders,
    selectedOrderId,
    setSelectedOrderId,
    updateOrderStatus,
    createOrder,
    setActiveSection,
    globalSearch,
  } = useStore();

  const [statusFilter, setStatusFilter] = useState<'All' | OrderStatus>('All');
  const [dateFilter, setDateFilter] = useState<string>('');
  const [waToastVisible, setWaToastVisible] = useState(false);
  const [showNewOrderModal, setShowNewOrderModal] = useState(false);

  const [formCustomer, setFormCustomer] = useState('');
  const [formPhone, setFormPhone] = useState('+92 300 ');
  const [formAddress, setFormAddress] = useState('');
  const [formProduct, setFormProduct] = useState('Chocolate Birthday Cake');
  const [formSize, setFormSize] = useState('2 Pounds');
  const [formFlavour, setFormFlavour] = useState('Dark Fudge');
  const [formQty, setFormQty] = useState('1');
  const [formTotal, setFormTotal] = useState('3500');
  const [formNotes, setFormNotes] = useState('');
  const [formPayment, setFormPayment] = useState('JazzCash');

  const q = globalSearch.trim().toLowerCase();

  const filteredOrders = orders.filter((order) => {
    const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
    const matchesDate = !dateFilter || order.deliveryDateIso === dateFilter;
    const matchesSearch =
      !q ||
      order.id.toLowerCase().includes(q) ||
      order.customerName.toLowerCase().includes(q) ||
      order.product.toLowerCase().includes(q) ||
      order.phone.toLowerCase().includes(q);
    return matchesStatus && matchesDate && matchesSearch;
  });

  const activeOrder =
    orders.find((o) => o.id === selectedOrderId) || filteredOrders[0] || orders[0];

  const handleSendWaUpdate = () => {
    setWaToastVisible(true);
    setTimeout(() => setWaToastVisible(false), 2600);
  };

  const handleCreateOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formCustomer.trim()) return;
    createOrder({
      customerId: 'custom-' + Date.now(),
      customerName: formCustomer.trim(),
      phone: formPhone.trim() || '+92 300 0000000',
      address: formAddress.trim() || 'DHA Phase 5, Lahore',
      product: formProduct.trim(),
      size: formSize.trim() || 'Standard',
      flavour: formFlavour.trim() || 'Signature',
      qty: Number(formQty) || 1,
      schedule: '09 Dec, 6:00 PM',
      deliveryDateIso: '2026-12-09',
      notes: formNotes.trim() || 'Standard bakery packaging.',
      paymentMethod: formPayment,
      paymentStatus: formPayment === 'Cash on Delivery' ? 'Pending' : 'Paid',
      totalAmount: Number(formTotal) || 2500,
      status: 'New',
      bookingType: 'Direct Order',
    });
    setFormCustomer('');
    setFormAddress('');
    setFormNotes('');
    setShowNewOrderModal(false);
  };

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Orders Management
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Track custom cake bookings, advance schedules, and WhatsApp order updates.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <div className="flex items-center gap-1.5">
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              aria-label="Filter by delivery date"
              className="px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface"
            />
            {dateFilter && (
              <button
                type="button"
                onClick={() => setDateFilter('')}
                className="px-2.5 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-sm text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => setShowNewOrderModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low font-label text-label-lg cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              add
            </span>
            <span>New Order</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveSection('whatsapp-inbox')}
            className="inline-flex items-center gap-gutter-sm px-4 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-chatkart-purple font-label text-label-lg shadow-sm transition-colors duration-150 cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              chat
            </span>
            <span>Capture from WhatsApp</span>
          </button>
        </div>
      </div>

      {/* Order Status Tabs */}
      <div
        role="tablist"
        aria-label="Order status filters"
        className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant"
      >
        {STATUS_TABS.map((tab) => {
          const active = statusFilter === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setStatusFilter(tab)}
              className={`px-3 py-1.5 rounded font-label text-label-md cursor-pointer whitespace-nowrap transition-colors ${
                active
                  ? 'bg-light-secondary-container text-light-primary'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Split Workspace: Orders Table + Order Detail Side Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg items-start">
        {/* Orders Table */}
        <div className="xl:col-span-8 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm overflow-hidden">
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
                    Product
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-label text-label-md text-light-on-surface-variant"
                  >
                    Qty
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-label text-label-md text-light-on-surface-variant"
                  >
                    Delivery Date
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-label text-label-md text-light-on-surface-variant"
                  >
                    Total
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-label text-label-md text-light-on-surface-variant"
                  >
                    Payment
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
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-4 py-10 text-center font-body text-body-md text-light-on-surface-variant"
                    >
                      No orders match the current filter. Try switching status tabs or clearing the date filter.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => {
                    const isSelected = activeOrder?.id === order.id;
                    return (
                      <tr
                        key={order.id}
                        onClick={() => setSelectedOrderId(order.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-light-secondary-container/40 hover:bg-light-secondary-container/50'
                            : 'hover:bg-light-surface-container-low'
                        }`}
                      >
                        <td className="px-4 py-3.5 font-mono text-mono-md text-light-primary">
                          {order.id}
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="font-label text-label-lg text-light-on-surface">
                            {order.customerName}
                          </div>
                          <div className="font-mono text-mono-md text-light-on-surface-variant">
                            {order.phone}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 font-body text-body-md text-light-on-surface">
                          {order.product}
                        </td>
                        <td className="px-4 py-3.5 font-body text-body-md text-light-on-surface tabular-nums">
                          {order.qty}
                        </td>
                        <td className="px-4 py-3.5 font-body text-body-md text-light-on-surface-variant whitespace-nowrap">
                          {order.schedule}
                        </td>
                        <td className="px-4 py-3.5 font-label text-label-lg text-light-on-surface tabular-nums whitespace-nowrap">
                          Rs. {order.totalAmount.toLocaleString()}
                        </td>
                        <td className="px-4 py-3.5 font-body text-body-sm text-light-on-surface-variant">
                          {order.paymentMethod}
                        </td>
                        <td className="px-4 py-3.5">
                          <StatusBadge status={order.status} />
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Order Detail Side Panel */}
        {activeOrder && (
          <aside className="xl:col-span-4 rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div className="flex items-start justify-between gap-2 pb-3 border-b border-light-outline-variant">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-mono-md text-light-primary">
                    {activeOrder.id}
                  </span>
                  <StatusBadge status={activeOrder.status} />
                </div>
                <h2 className="font-headline text-title-lg text-light-on-surface mt-1">
                  {activeOrder.customerName}
                </h2>
                <p className="font-mono text-mono-md text-light-on-surface-variant">
                  {activeOrder.phone}
                </p>
              </div>
              <span className="px-2.5 py-1 rounded bg-bakery-cream border border-bakery-beige font-label text-label-md text-bakery-cocoa whitespace-nowrap">
                {activeOrder.bookingType}
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="font-label text-label-md text-light-on-surface-variant">
                Delivery Address
              </div>
              <p className="font-body text-body-md text-light-on-surface">
                {activeOrder.address}
              </p>
            </div>

            {/* Cake Customization Box */}
            <div className="p-3 rounded-md bg-bakery-cream border border-bakery-beige flex flex-col gap-2">
              <div className="font-label text-label-md text-bakery-cocoa">
                Ordered Bakery Item &amp; Customization
              </div>
              <div className="font-title text-title-md text-light-on-surface">
                {activeOrder.product}
              </div>
              <div className="grid grid-cols-2 gap-2 text-body-sm">
                <div>
                  <span className="text-light-on-surface-variant">Size:</span>{' '}
                  <span className="font-label text-light-on-surface">
                    {activeOrder.size}
                  </span>
                </div>
                <div>
                  <span className="text-light-on-surface-variant">Flavour:</span>{' '}
                  <span className="font-label text-light-on-surface">
                    {activeOrder.flavour}
                  </span>
                </div>
                <div>
                  <span className="text-light-on-surface-variant">Quantity:</span>{' '}
                  <span className="font-label text-light-on-surface tabular-nums">
                    {activeOrder.qty}
                  </span>
                </div>
                <div>
                  <span className="text-light-on-surface-variant">Schedule:</span>{' '}
                  <span className="font-label text-light-on-surface">
                    {activeOrder.schedule}
                  </span>
                </div>
              </div>
              <div className="pt-1 border-t border-bakery-beige font-body text-body-sm text-light-on-surface">
                <span className="font-label text-bakery-cocoa">Note:</span>{' '}
                <span>{activeOrder.notes}</span>
              </div>
            </div>

            {/* Payment */}
            <div className="flex items-center justify-between p-3 rounded bg-light-surface-container-low border border-light-outline-variant">
              <div>
                <div className="font-body text-body-sm text-light-on-surface-variant">
                  Payment Method
                </div>
                <div className="font-label text-label-lg text-light-on-surface">
                  {activeOrder.paymentMethod} · {activeOrder.paymentStatus}
                </div>
              </div>
              <div className="font-headline text-title-lg text-light-primary tabular-nums">
                Rs. {activeOrder.totalAmount.toLocaleString()}
              </div>
            </div>

            {/* Order Timeline */}
            <div className="flex flex-col gap-2">
              <div className="font-label text-label-md text-light-on-surface-variant">
                Order Timeline
              </div>
              <div className="flex flex-col gap-2 pl-3 border-l-2 border-light-outline-variant text-body-sm">
                {activeOrder.timeline.map((evt, idx) => (
                  <div
                    key={`${evt.label}-${idx}`}
                    className={
                      evt.highlight ? 'text-light-primary' : 'text-light-on-surface'
                    }
                  >
                    <span className="font-label">{evt.label}</span> · {evt.time}
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-2 pt-2 border-t border-light-outline-variant">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => updateOrderStatus(activeOrder.id, 'Confirmed')}
                  className="px-2 py-2 rounded bg-light-secondary-container text-light-on-secondary-container hover:bg-light-primary hover:text-light-on-primary font-label text-label-md whitespace-nowrap cursor-pointer transition-colors"
                >
                  Confirm Order
                </button>
                <button
                  type="button"
                  onClick={() => updateOrderStatus(activeOrder.id, 'Preparing')}
                  className="px-2 py-2 rounded bg-warning-container text-on-warning-container hover:opacity-90 font-label text-label-md whitespace-nowrap cursor-pointer transition-opacity"
                >
                  Mark as Preparing
                </button>
                <button
                  type="button"
                  onClick={() => updateOrderStatus(activeOrder.id, 'Ready for Pickup')}
                  className="px-2 py-2 rounded bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-tertiary-container font-label text-label-md whitespace-nowrap cursor-pointer"
                >
                  Mark as Ready
                </button>
                <button
                  type="button"
                  onClick={() => updateOrderStatus(activeOrder.id, 'Delivered')}
                  className="px-2 py-2 rounded bg-light-tertiary-container text-light-on-tertiary-container hover:bg-light-tertiary hover:text-light-on-tertiary font-label text-label-md whitespace-nowrap cursor-pointer transition-colors"
                >
                  Mark as Delivered
                </button>
              </div>
              <button
                type="button"
                onClick={handleSendWaUpdate}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-tertiary text-light-on-tertiary hover:opacity-95 font-label text-label-lg cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
                <span>Send WhatsApp Update</span>
              </button>
              {waToastVisible && (
                <div className="p-2.5 rounded bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-md text-center">
                  WhatsApp status update sent to {activeOrder.customerName}!
                </div>
              )}
            </div>
          </aside>
        )}
      </div>

      {/* New Order Modal */}
      {showNewOrderModal && (
        <div className="fixed inset-0 bg-dark-navy/40 flex items-center justify-center p-4 z-50">
          <div className="w-full max-w-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-6 shadow-xl flex flex-col gap-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Add New Bakery Order
              </h2>
              <button
                type="button"
                onClick={() => setShowNewOrderModal(false)}
                aria-label="Close modal"
                className="w-8 h-8 rounded border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <form onSubmit={handleCreateOrderSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-label text-label-md mb-1">Customer Name</label>
                <input
                  type="text"
                  required
                  value={formCustomer}
                  onChange={(e) => setFormCustomer(e.target.value)}
                  placeholder="e.g., Zainab Tariq"
                  className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
                />
              </div>
              <div>
                <label className="block font-label text-label-md mb-1">WhatsApp Number</label>
                <input
                  type="text"
                  value={formPhone}
                  onChange={(e) => setFormPhone(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low font-mono text-mono-md"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-label text-label-md mb-1">Bakery Item</label>
                <input
                  type="text"
                  required
                  value={formProduct}
                  onChange={(e) => setFormProduct(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
                />
              </div>
              <div>
                <label className="block font-label text-label-md mb-1">Size</label>
                <input
                  type="text"
                  value={formSize}
                  onChange={(e) => setFormSize(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
                />
              </div>
              <div>
                <label className="block font-label text-label-md mb-1">Flavour</label>
                <input
                  type="text"
                  value={formFlavour}
                  onChange={(e) => setFormFlavour(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
                />
              </div>
              <div>
                <label className="block font-label text-label-md mb-1">Quantity</label>
                <input
                  type="number"
                  min={1}
                  value={formQty}
                  onChange={(e) => setFormQty(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
                />
              </div>
              <div>
                <label className="block font-label text-label-md mb-1">Total (Rs.)</label>
                <input
                  type="number"
                  required
                  value={formTotal}
                  onChange={(e) => setFormTotal(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
                />
              </div>
              <div>
                <label className="block font-label text-label-md mb-1">Payment Method</label>
                <select
                  value={formPayment}
                  onChange={(e) => setFormPayment(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
                >
                  <option>JazzCash</option>
                  <option>Easypaisa</option>
                  <option>Cash on Delivery</option>
                </select>
              </div>
              <div>
                <label className="block font-label text-label-md mb-1">Delivery Address</label>
                <input
                  type="text"
                  value={formAddress}
                  onChange={(e) => setFormAddress(e.target.value)}
                  placeholder="DHA Phase 5, Lahore"
                  className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-label text-label-md mb-1">Cake Customization Note</label>
                <input
                  type="text"
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  placeholder="Birthday name, frosting preference..."
                  className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
                />
              </div>
              <div className="sm:col-span-2 flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewOrderModal(false)}
                  className="px-4 py-2 rounded border border-light-outline-variant font-label text-label-md cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer"
                >
                  Create Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
