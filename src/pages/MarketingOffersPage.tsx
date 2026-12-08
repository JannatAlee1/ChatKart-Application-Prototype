import React, { useState } from 'react';
import { ASSETS } from '../data/initialData';
import { useStore } from '../context/StoreContext';
import { SafeImage } from '../components/SafeImage';

export function MarketingOffersPage() {
  const { campaigns, addCampaign, globalSearch } = useStore();

  const [selectedCampaignId, setSelectedCampaignId] = useState<string>(
    campaigns[0]?.id || 'camp-1'
  );
  const [broadcastToast, setBroadcastToast] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [discountType, setDiscountType] = useState('Percentage OFF');
  const [discountValue, setDiscountValue] = useState('15');
  const [startDate, setStartDate] = useState('2026-12-10');
  const [endDate, setEndDate] = useState('2026-12-15');
  const [audience, setAudience] = useState('All Customers (96)');

  const q = globalSearch.trim().toLowerCase();
  const filteredCampaigns = campaigns.filter(
    (c) =>
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.targetSummary.toLowerCase().includes(q)
  );

  const activeCampaign =
    campaigns.find((c) => c.id === selectedCampaignId) || campaigns[0];

  const handleSendOffer = () => {
    setBroadcastToast(true);
    setTimeout(() => setBroadcastToast(false), 2600);
  };

  const handleCreateOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const summaryText =
      description.trim() ||
      `Enjoy ${discountValue}% off on your next bakery order from ${startDate} to ${endDate}.`;

    addCampaign({
      title: title.trim(),
      status: 'Active',
      targetSummary: `Target: ${audience} • Valid ${startDate}–${endDate} • Just launched`,
      previewText: `Assalam o Alaikum! ${summaryText} Reply "ORDER" to claim your offer from The Buttercream Bakery!`,
      audienceLabel: `Audience: ${audience}`,
      image: ASSETS.classicCheesecake,
      discountType,
      discountValue: Number(discountValue) || 15,
      startDate,
      endDate,
    });

    setTitle('');
    setDescription('');
    setModalOpen(false);
  };

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Marketing &amp; Offers
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Broadcast seasonal bakery deals directly to repeat and VIP WhatsApp customers.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-chatkart-purple font-label text-label-lg shadow-sm cursor-pointer whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            add
          </span>
          <span>Create New Offer</span>
        </button>
      </div>

      {/* Campaign Performance Summary */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
        <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4 shadow-sm">
          <div className="font-body text-body-sm text-light-on-surface-variant">
            Messages Delivered
          </div>
          <div className="font-headline text-headline-lg text-light-on-surface tabular-nums mt-1">
            342
          </div>
          <div className="font-body text-body-sm text-light-tertiary mt-0.5">
            96.4% WhatsApp open rate
          </div>
        </div>
        <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4 shadow-sm">
          <div className="font-body text-body-sm text-light-on-surface-variant">
            Orders from Campaigns
          </div>
          <div className="font-headline text-headline-lg text-light-primary tabular-nums mt-1">
            38
          </div>
          <div className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
            11.1% conversion rate
          </div>
        </div>
        <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4 shadow-sm">
          <div className="font-body text-body-sm text-light-on-surface-variant">
            Campaign Revenue
          </div>
          <div className="font-headline text-headline-lg text-light-on-surface tabular-nums mt-1">
            Rs. 41,200
          </div>
          <div className="font-body text-body-sm text-light-tertiary mt-0.5">
            +22% repeat orders
          </div>
        </div>
      </section>

      {/* Active & Previous Campaigns + WhatsApp Promotional Preview */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg items-start">
        <div className="xl:col-span-7 flex flex-col gap-gutter-md">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Active &amp; Previous Campaigns
          </h2>

          {filteredCampaigns.map((camp) => {
            const isSelected = activeCampaign?.id === camp.id;
            const isPrevious = camp.status === 'Previous';
            return (
              <article
                key={camp.id}
                onClick={() => setSelectedCampaignId(camp.id)}
                className={`rounded-md border p-4 flex flex-col gap-2 cursor-pointer transition-colors ${
                  isPrevious
                    ? 'bg-light-surface-container-low'
                    : 'bg-light-surface-container-lowest shadow-sm'
                } ${
                  isSelected
                    ? 'border-light-primary'
                    : 'border-light-outline-variant hover:border-light-primary/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-title text-title-md text-light-on-surface">
                    {camp.title}
                  </h3>
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-label text-label-md shrink-0 ${
                      camp.status === 'Active'
                        ? camp.title.includes('Loyal')
                          ? 'bg-light-secondary-container text-light-on-secondary-container'
                          : 'bg-light-tertiary-container text-light-on-tertiary-container'
                        : 'bg-light-surface-container text-light-on-surface-variant'
                    }`}
                  >
                    {camp.status}
                  </span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {camp.targetSummary}
                </p>
              </article>
            );
          })}
        </div>

        {/* WhatsApp Promotional Message Preview */}
        {activeCampaign && (
          <aside className="xl:col-span-5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-4">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              WhatsApp Broadcast Preview
            </h2>
            <div className="rounded-md bg-bakery-cream border border-bakery-beige p-4 flex flex-col gap-3">
              <SafeImage
                src={activeCampaign.image}
                alt={activeCampaign.title}
                className="w-full h-40 object-cover rounded"
              />
              <p className="font-body text-body-md text-light-on-surface">
                {activeCampaign.previewText}
              </p>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                {activeCampaign.audienceLabel}
              </span>
            </div>
            <button
              type="button"
              onClick={handleSendOffer}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-tertiary text-light-on-tertiary hover:opacity-95 font-label text-label-lg cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                send
              </span>
              <span>Send Offer via WhatsApp</span>
            </button>
            {broadcastToast && (
              <div className="p-2.5 rounded bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-md text-center">
                WhatsApp broadcast queued ({activeCampaign.audienceLabel})!
              </div>
            )}
          </aside>
        )}
      </div>

      {/* Offer Creation Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-dark-navy/40 flex items-center justify-center p-4 z-50">
          <div className="w-full max-w-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-6 shadow-xl flex flex-col gap-4">
            <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Create New Offer
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="w-8 h-8 rounded border border-light-outline-variant flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <form onSubmit={handleCreateOffer} className="flex flex-col gap-3">
              <div>
                <label className="block font-label text-label-md mb-1">
                  Offer Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Winter Cheesecake Treat — 15% OFF"
                  className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
                />
              </div>
              <div>
                <label className="block font-label text-label-md mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Exclusive 15% discount on Classic Cheesecakes..."
                  className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-label text-label-md mb-1">
                    Discount Type
                  </label>
                  <select
                    value={discountType}
                    onChange={(e) => setDiscountType(e.target.value)}
                    className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
                  >
                    <option>Percentage OFF</option>
                    <option>Flat Rs. Discount</option>
                    <option>Free Add-on Item</option>
                  </select>
                </div>
                <div>
                  <label className="block font-label text-label-md mb-1">
                    Discount %
                  </label>
                  <input
                    type="number"
                    value={discountValue}
                    onChange={(e) => setDiscountValue(e.target.value)}
                    className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
                  />
                </div>
                <div>
                  <label className="block font-label text-label-md mb-1">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
                  />
                </div>
                <div>
                  <label className="block font-label text-label-md mb-1">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
                  />
                </div>
              </div>
              <div>
                <label className="block font-label text-label-md mb-1">
                  Target Audience
                </label>
                <select
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
                >
                  <option>All Customers (96)</option>
                  <option>Repeat Customers (54)</option>
                  <option>VIP Customers (12)</option>
                  <option>Previous Cake Buyers</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded border border-light-outline-variant font-label text-label-md cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer"
                >
                  Launch Offer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
