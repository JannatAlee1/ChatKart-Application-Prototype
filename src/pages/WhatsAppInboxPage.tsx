import React, { useEffect, useRef, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Order } from '../types';
import { SafeImage } from '../components/SafeImage';

export function WhatsAppInboxPage() {
  const {
    chats,
    customers,
    selectedChatId,
    setSelectedChatId,
    markChatRead,
    sendChatMessage,
    createOrderFromChat,
    unreadChatsCount,
    openOrderInOrders,
  } = useStore();

  const [chatSearch, setChatSearch] = useState('');
  const [messageInput, setMessageInput] = useState('');
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeChat = chats.find((c) => c.id === selectedChatId) || chats[0];
  const activeCustomer =
    customers.find((c) => c.id === activeChat?.customerId) || customers[0];

  const filteredChats = chats.filter((c) => {
    const q = chatSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      c.name.toLowerCase().includes(q) ||
      c.phone.toLowerCase().includes(q) ||
      c.messages.some((m) => m.text.toLowerCase().includes(q))
    );
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeChat?.messages.length, activeChat?.id]);

  const handleSelectChat = (chatId: string) => {
    setSelectedChatId(chatId);
    markChatRead(chatId);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim() || !activeChat) return;
    sendChatMessage(activeChat.id, messageInput);
    setMessageInput('');
  };

  const handleConvertToOrder = () => {
    if (!activeChat) return;
    const order = createOrderFromChat(activeChat.id);
    if (order) {
      setCreatedOrder(order);
    }
  };

  const applyQuickReply = (templateType: 'menu' | 'payment' | 'price') => {
    if (templateType === 'menu') {
      setMessageInput(
        'Here is The Buttercream Bakery menu: Chocolate Fudge Cake (Rs. 2,500), Red Velvet Cake (Rs. 3,000), Brownies Box (Rs. 1,200).'
      );
    } else if (templateType === 'payment') {
      setMessageInput(
        'You can send advance payment via JazzCash / Easypaisa on 0300-4512890 (Sarah).'
      );
    } else {
      setMessageInput(
        'A 2 Pound Chocolate Birthday Cake is Rs. 3,500 including custom name piping!'
      );
    }
  };

  if (!activeChat) return null;

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md min-h-[760px]">
        {/* Left Column: Conversations List */}
        <section className="lg:col-span-3 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col overflow-hidden">
          <div className="p-3 border-b border-light-outline-variant flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <h1 className="font-headline text-title-md text-light-on-surface whitespace-nowrap">
                WhatsApp Chats
              </h1>
              <span className="px-2 py-0.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-md whitespace-nowrap tabular-nums">
                {unreadChatsCount} Unread
              </span>
            </div>
            <div className="relative">
              <span
                className="material-symbols-outlined text-title-md text-light-on-surface-variant absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={chatSearch}
                onChange={(e) => setChatSearch(e.target.value)}
                placeholder="Search conversations..."
                aria-label="Search conversations"
                className="w-full pl-9 pr-3 py-1.5 rounded bg-light-surface-container-low border border-light-outline-variant text-body-sm text-light-on-surface"
              />
            </div>
          </div>

          <div className="flex-1 divide-y divide-light-outline-variant overflow-y-auto">
            {filteredChats.map((chat) => {
              const isSelected = chat.id === activeChat.id;
              const lastMsg = chat.messages[chat.messages.length - 1]?.text || '';
              return (
                <button
                  key={chat.id}
                  type="button"
                  onClick={() => handleSelectChat(chat.id)}
                  className={`w-full p-3 text-left flex items-start gap-3 cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-light-secondary-container/50 hover:bg-light-secondary-container/60'
                      : 'hover:bg-light-surface-container-low'
                  }`}
                >
                  <SafeImage
                    src={chat.avatar}
                    alt={chat.name}
                    fallbackIcon=""
                    fallbackText={chat.name}
                    className="w-10 h-10 rounded-full object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-label text-label-lg text-light-on-surface truncate">
                        {chat.name}
                      </span>
                      <span
                        className={`font-body text-body-sm shrink-0 ${
                          chat.unreadCount > 0
                            ? 'text-light-tertiary'
                            : 'text-light-on-surface-variant'
                        }`}
                      >
                        {chat.lastTime}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 mt-0.5">
                      <span className="font-body text-body-sm text-light-on-surface-variant truncate">
                        {lastMsg}
                      </span>
                      {chat.unreadCount > 0 && (
                        <span className="w-5 h-5 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-md flex items-center justify-center shrink-0 tabular-nums">
                          {chat.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Middle Column: Conversation Thread + Intelligent Order Extraction */}
        <section className="lg:col-span-6 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col overflow-hidden">
          {/* Chat Header */}
          <div className="px-4 py-3 border-b border-light-outline-variant flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <SafeImage
                src={activeChat.avatar}
                alt={activeChat.name}
                fallbackIcon=""
                fallbackText={activeChat.name}
                className="w-10 h-10 rounded-full object-cover shrink-0"
              />
              <div className="min-w-0">
                <div className="font-title text-title-md text-light-on-surface truncate">
                  {activeChat.name}
                </div>
                <div className="font-mono text-mono-md text-light-tertiary truncate">
                  {activeChat.statusText}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={handleConvertToOrder}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-primary text-light-on-primary hover:bg-chatkart-purple font-label text-label-md cursor-pointer shrink-0 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                shopping_bag
              </span>
              <span>Convert to Order</span>
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 bg-bakery-cream/60 flex flex-col gap-3 overflow-y-auto max-h-[430px]">
            {activeChat.messages.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-md rounded-md p-3 shadow-sm ${
                  msg.sender === 'customer'
                    ? 'self-start rounded-tl-none bg-light-surface-container-lowest border border-light-outline-variant'
                    : 'self-end rounded-tr-none bg-light-secondary-container border border-light-surface-variant'
                }`}
              >
                {msg.isAutoReply && (
                  <div className="flex items-center gap-1.5 mb-1">
                    <span
                      className="material-symbols-outlined text-body-sm text-light-primary"
                      aria-hidden="true"
                    >
                      smart_toy
                    </span>
                    <span className="font-label text-label-md text-light-primary">
                      Auto-Reply
                    </span>
                  </div>
                )}
                <p className="font-body text-body-md text-light-on-surface">{msg.text}</p>
                <span className="block text-right font-body text-body-sm text-light-on-surface-variant mt-1">
                  {msg.time}
                  {msg.sender === 'bakery' ? ' ✓✓' : ''}
                </span>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Intelligent Order Extraction Card */}
          <div className="mx-4 my-3 p-3.5 rounded-md bg-light-secondary-container border border-light-primary/30 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-1.5 text-light-primary font-label text-label-md">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  auto_awesome
                </span>
                <span>Intelligent Order Extraction</span>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 font-body text-body-sm text-light-on-surface">
                <span>
                  <strong>Product:</strong> {activeChat.extraction.product}
                </span>
                <span>
                  <strong>Size:</strong> {activeChat.extraction.size}
                </span>
                <span>
                  <strong>Qty:</strong> {activeChat.extraction.qty}
                </span>
                <span>
                  <strong>Delivery:</strong> {activeChat.extraction.delivery}
                </span>
                <span>
                  <strong>Customization:</strong> {activeChat.extraction.custom}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleConvertToOrder}
              className="px-4 py-2 rounded bg-light-tertiary text-light-on-tertiary hover:opacity-95 font-label text-label-md shadow-sm cursor-pointer shrink-0 whitespace-nowrap"
            >
              Create Order from Chat
            </button>
          </div>

          {/* Quick Reply Templates + Message Input */}
          <div className="p-3 border-t border-light-outline-variant flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => applyQuickReply('menu')}
                className="px-2.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-on-surface-variant hover:text-light-primary cursor-pointer"
              >
                Send Bakery Menu
              </button>
              <button
                type="button"
                onClick={() => applyQuickReply('payment')}
                className="px-2.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-on-surface-variant hover:text-light-primary cursor-pointer"
              >
                Share JazzCash / Easypaisa
              </button>
              <button
                type="button"
                onClick={() => applyQuickReply('price')}
                className="px-2.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-on-surface-variant hover:text-light-primary cursor-pointer"
              >
                Confirm 2 lb Price (Rs. 3,500)
              </button>
            </div>
            <form onSubmit={handleSendMessage} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => applyQuickReply('menu')}
                aria-label="Insert bakery menu attachment"
                className="w-9 h-9 rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface flex items-center justify-center cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  attach_file
                </span>
              </button>
              <input
                type="text"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                placeholder="Type a WhatsApp reply..."
                aria-label="Type a WhatsApp reply"
                className="flex-1 px-3.5 py-2 rounded bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus:border-light-primary"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-tertiary text-light-on-tertiary hover:opacity-95 font-label text-label-lg cursor-pointer shrink-0"
              >
                <span>Send</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  send
                </span>
              </button>
            </form>
          </div>
        </section>

        {/* Right Column: Customer Details */}
        <aside className="lg:col-span-3 rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-3 pb-3 border-b border-light-outline-variant">
            <SafeImage
              src={activeChat.avatar}
              alt={activeChat.name}
              fallbackIcon=""
              fallbackText={activeChat.name}
              className="w-12 h-12 rounded-full object-cover shrink-0"
            />
            <div className="min-w-0">
              <h2 className="font-title text-title-md text-light-on-surface truncate">
                {activeChat.name}
              </h2>
              <p className="font-mono text-mono-md text-light-on-surface-variant truncate">
                {activeChat.phone}
              </p>
              <span className="mt-1 inline-block px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
                {activeCustomer.tag}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="p-3 rounded bg-light-surface-container-low border border-light-outline-variant">
              <div className="font-body text-body-sm text-light-on-surface-variant">
                Total Orders
              </div>
              <div className="font-headline text-title-lg text-light-on-surface tabular-nums">
                {activeCustomer.ordersCount}
              </div>
            </div>
            <div className="p-3 rounded bg-light-surface-container-low border border-light-outline-variant">
              <div className="font-body text-body-sm text-light-on-surface-variant">
                Total Spending
              </div>
              <div className="font-headline text-title-lg text-light-primary tabular-nums">
                Rs. {activeCustomer.totalSpending.toLocaleString()}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="font-label text-label-md text-light-on-surface-variant">
              Current Order Status
            </div>
            <div className="p-2.5 rounded bg-warning-container text-on-warning-container font-label text-label-md flex items-center justify-between">
              <span>{activeChat.currentOrderStatusLabel}</span>
              <span className="font-mono text-mono-md">{activeChat.currentOrderId}</span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="font-label text-label-md text-light-on-surface-variant">
              Previous Purchases
            </div>
            <div className="flex flex-col gap-2 text-body-sm">
              {activeCustomer.previousPurchases.map((p, idx) => (
                <div
                  key={`${p.item}-${idx}`}
                  className={`p-2 rounded border flex justify-between gap-2 ${
                    idx === 0
                      ? 'bg-bakery-cream border-bakery-beige'
                      : 'bg-light-surface-container-low border-light-outline-variant'
                  }`}
                >
                  <span className="truncate">{p.item}</span>
                  <span className="font-label tabular-nums shrink-0">
                    Rs. {p.price.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="font-label text-label-md text-light-on-surface-variant">
              Customer Notes
            </div>
            <p className="p-2.5 rounded bg-light-surface-container-low border border-light-outline-variant font-body text-body-sm text-light-on-surface">
              {activeCustomer.notes}
            </p>
          </div>
        </aside>
      </div>

      {/* Order Created Confirmation Modal */}
      {createdOrder && (
        <div className="fixed inset-0 bg-dark-navy/40 flex items-center justify-center p-4 z-50">
          <div className="w-full max-w-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-6 shadow-xl flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-light-tertiary-container text-light-on-tertiary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  check_circle
                </span>
              </span>
              <div>
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  Order {createdOrder.id} Created!
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Captured directly from {createdOrder.customerName}&apos;s WhatsApp chat.
                </p>
              </div>
            </div>
            <div className="p-3 rounded bg-bakery-cream border border-bakery-beige font-body text-body-md text-light-on-surface flex flex-col gap-1">
              <div>
                <strong>Item:</strong> {createdOrder.product} ({createdOrder.size})
              </div>
              <div>
                <strong>Delivery:</strong> {createdOrder.schedule}
              </div>
              <div>
                <strong>Estimated Total:</strong> Rs.{' '}
                {createdOrder.totalAmount.toLocaleString()}
              </div>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setCreatedOrder(null)}
                className="px-4 py-2 rounded border border-light-outline-variant text-light-on-surface font-label text-label-md cursor-pointer"
              >
                Stay in Inbox
              </button>
              <button
                type="button"
                onClick={() => {
                  const id = createdOrder.id;
                  setCreatedOrder(null);
                  openOrderInOrders(id);
                }}
                className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer"
              >
                View in Orders
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
