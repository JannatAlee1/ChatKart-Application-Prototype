import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';

export function SettingsPage() {
  const { settings, updateSettings } = useStore();

  const [businessName, setBusinessName] = useState(settings.businessName);
  const [category, setCategory] = useState(settings.category);
  const [description, setDescription] = useState(settings.description);
  const [contactNumber, setContactNumber] = useState(settings.contactNumber);
  const [workingHours, setWorkingHours] = useState(settings.workingHours);
  const [address, setAddress] = useState(settings.address);
  const [savedToast, setSavedToast] = useState(false);
  const [supportModal, setSupportModal] = useState<'faqs' | 'contact' | 'upgrade' | null>(
    null
  );
  const [supportSubmitted, setSupportSubmitted] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      businessName: businessName.trim() || 'The Buttercream Bakery',
      category: category.trim() || 'Home Bakery',
      description: description.trim(),
      contactNumber: contactNumber.trim(),
      workingHours: workingHours.trim(),
      address: address.trim(),
    });
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  return (
    <div className="flex flex-col gap-gutter-lg max-w-5xl">
      <div>
        <h1 className="font-headline text-headline-lg text-light-on-surface">
          Settings
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Configure {settings.businessName} profile, WhatsApp connection, payments, and
          ChatKart plan.
        </p>
      </div>

      {/* Business Profile */}
      <form
        onSubmit={handleSaveProfile}
        className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-4"
      >
        <h2 className="font-headline text-title-lg text-light-on-surface">
          Business Profile
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-label text-label-md mb-1">Business Name</label>
            <input
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
            />
          </div>
          <div>
            <label className="block font-label text-label-md mb-1">Category</label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block font-label text-label-md mb-1">
              Business Description
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
            />
          </div>
          <div>
            <label className="block font-label text-label-md mb-1">
              Contact Number
            </label>
            <input
              type="text"
              value={contactNumber}
              onChange={(e) => setContactNumber(e.target.value)}
              className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low font-mono text-mono-md"
            />
          </div>
          <div>
            <label className="block font-label text-label-md mb-1">Working Hours</label>
            <input
              type="text"
              value={workingHours}
              onChange={(e) => setWorkingHours(e.target.value)}
              className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block font-label text-label-md mb-1">
              Business Address
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
            />
          </div>
        </div>
        <div className="flex items-center justify-end gap-3">
          {savedToast && (
            <span className="font-label text-label-md text-light-tertiary">
              Profile saved!
            </span>
          )}
          <button
            type="submit"
            className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer"
          >
            Save Profile
          </button>
        </div>
      </form>

      {/* WhatsApp Integration & Language Preferences */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
        <section className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                WhatsApp Integration
              </h2>
              <span
                className={`px-2.5 py-0.5 rounded-full font-label text-label-md ${
                  settings.whatsappConnected
                    ? 'bg-light-tertiary-container text-light-on-tertiary-container'
                    : 'bg-light-error-container text-light-on-error-container'
                }`}
              >
                {settings.whatsappConnected ? 'Connected' : 'Disconnected'}
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Connected Number:{' '}
              <span className="font-mono text-light-on-surface">
                {settings.contactNumber}
              </span>
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() =>
                updateSettings({ whatsappConnected: !settings.whatsappConnected })
              }
              className="px-3.5 py-2 rounded border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
            >
              {settings.whatsappConnected ? 'Disconnect' : 'Connect'}
            </button>
            <button
              type="button"
              onClick={() => updateSettings({ whatsappConnected: true })}
              className="px-3.5 py-2 rounded bg-light-tertiary text-light-on-tertiary font-label text-label-md cursor-pointer"
            >
              Reconnect
            </button>
          </div>
        </section>

        <section className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-3">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Language Preferences
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Default language for automated customer replies.
          </p>
          <select
            value={settings.languagePreference}
            onChange={(e) =>
              updateSettings({
                languagePreference: e.target.value as
                  | 'Roman Urdu + English'
                  | 'English'
                  | 'Urdu',
              })
            }
            className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
          >
            <option value="Roman Urdu + English">Roman Urdu + English</option>
            <option value="English">English</option>
            <option value="Urdu">Urdu</option>
          </select>
        </section>
      </div>

      {/* Payment Methods & Notification Settings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
        <section className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-3">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Payment Methods
          </h2>
          <label className="flex items-center justify-between p-2.5 rounded bg-light-surface-container-low border border-light-outline-variant cursor-pointer">
            <span className="font-label text-label-lg">JazzCash</span>
            <input
              type="checkbox"
              checked={settings.paymentMethods.jazzCash}
              onChange={(e) =>
                updateSettings({
                  paymentMethods: {
                    ...settings.paymentMethods,
                    jazzCash: e.target.checked,
                  },
                })
              }
              className="w-4 h-4 rounded text-light-primary"
            />
          </label>
          <label className="flex items-center justify-between p-2.5 rounded bg-light-surface-container-low border border-light-outline-variant cursor-pointer">
            <span className="font-label text-label-lg">Easypaisa</span>
            <input
              type="checkbox"
              checked={settings.paymentMethods.easypaisa}
              onChange={(e) =>
                updateSettings({
                  paymentMethods: {
                    ...settings.paymentMethods,
                    easypaisa: e.target.checked,
                  },
                })
              }
              className="w-4 h-4 rounded text-light-primary"
            />
          </label>
          <label className="flex items-center justify-between p-2.5 rounded bg-light-surface-container-low border border-light-outline-variant cursor-pointer">
            <span className="font-label text-label-lg">Cash on Delivery (COD)</span>
            <input
              type="checkbox"
              checked={settings.paymentMethods.cod}
              onChange={(e) =>
                updateSettings({
                  paymentMethods: {
                    ...settings.paymentMethods,
                    cod: e.target.checked,
                  },
                })
              }
              className="w-4 h-4 rounded text-light-primary"
            />
          </label>
        </section>

        <section className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-3">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Notification Settings
          </h2>
          <label className="flex items-center justify-between p-2.5 rounded bg-light-surface-container-low border border-light-outline-variant cursor-pointer">
            <span className="font-label text-label-lg">New Order Notifications</span>
            <input
              type="checkbox"
              checked={settings.notifications.newOrder}
              onChange={(e) =>
                updateSettings({
                  notifications: {
                    ...settings.notifications,
                    newOrder: e.target.checked,
                  },
                })
              }
              className="w-4 h-4 rounded text-light-primary"
            />
          </label>
          <label className="flex items-center justify-between p-2.5 rounded bg-light-surface-container-low border border-light-outline-variant cursor-pointer">
            <span className="font-label text-label-lg">Payment Notifications</span>
            <input
              type="checkbox"
              checked={settings.notifications.payment}
              onChange={(e) =>
                updateSettings({
                  notifications: {
                    ...settings.notifications,
                    payment: e.target.checked,
                  },
                })
              }
              className="w-4 h-4 rounded text-light-primary"
            />
          </label>
          <label className="flex items-center justify-between p-2.5 rounded bg-light-surface-container-low border border-light-outline-variant cursor-pointer">
            <span className="font-label text-label-lg">
              Customer Message Notifications
            </span>
            <input
              type="checkbox"
              checked={settings.notifications.customerMessage}
              onChange={(e) =>
                updateSettings({
                  notifications: {
                    ...settings.notifications,
                    customerMessage: e.target.checked,
                  },
                })
              }
              className="w-4 h-4 rounded text-light-primary"
            />
          </label>
        </section>
      </div>

      {/* Subscription + Help & Support */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
        <section className="rounded-md bg-light-secondary-container border border-light-primary/30 p-gutter-lg flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Subscription
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md">
                {settings.planName}
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-2">
              Includes WhatsApp order capture, basic auto-replies, and monthly sales
              reports.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSupportModal('upgrade')}
            className="w-full px-4 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg cursor-pointer"
          >
            {settings.planName === 'Pro Plan' ? 'Manage Pro Plan' : 'Upgrade Plan'}
          </button>
        </section>

        <section
          id="help-support"
          className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-4"
        >
          <div>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Help &amp; Support
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
              Need help setting up JazzCash or WhatsApp auto-replies for your bakery?
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setSupportModal('faqs')}
              className="px-4 py-2 rounded border border-light-outline-variant font-label text-label-md text-light-on-surface cursor-pointer"
            >
              View FAQs
            </button>
            <button
              type="button"
              onClick={() => {
                setSupportSubmitted(false);
                setSupportModal('contact');
              }}
              className="px-4 py-2 rounded bg-light-tertiary text-light-on-tertiary font-label text-label-md cursor-pointer"
            >
              Contact Support
            </button>
          </div>
        </section>
      </div>

      {/* Support / Plan Modal */}
      {supportModal && (
        <div className="fixed inset-0 bg-dark-navy/40 flex items-center justify-center p-4 z-50">
          <div className="w-full max-w-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-6 shadow-xl flex flex-col gap-4">
            <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant">
              <h3 className="font-headline text-headline-md text-light-on-surface">
                {supportModal === 'faqs'
                  ? 'ChatKart Bakery FAQs'
                  : supportModal === 'upgrade'
                  ? 'ChatKart Pro Plan'
                  : 'Contact Support'}
              </h3>
              <button
                type="button"
                onClick={() => setSupportModal(null)}
                aria-label="Close modal"
                className="w-8 h-8 rounded border border-light-outline-variant flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            {supportModal === 'faqs' && (
              <div className="flex flex-col gap-3 text-body-sm text-light-on-surface">
                <div className="p-3 rounded bg-bakery-cream border border-bakery-beige">
                  <div className="font-label">How does WhatsApp order capture work?</div>
                  <p className="text-light-on-surface-variant mt-1">
                    Open any conversation in WhatsApp Inbox and click &quot;Create Order
                    from Chat&quot; to convert extracted cake details into an order.
                  </p>
                </div>
                <div className="p-3 rounded bg-light-surface-container-low border border-light-outline-variant">
                  <div className="font-label">Can I accept JazzCash &amp; Easypaisa?</div>
                  <p className="text-light-on-surface-variant mt-1">
                    Yes, toggle them in Payment Methods and share your details using the
                    Inbox Quick Reply button.
                  </p>
                </div>
              </div>
            )}

            {supportModal === 'upgrade' && (
              <div className="flex flex-col gap-3">
                <div className="p-4 rounded bg-light-secondary-container border border-light-primary/30">
                  <div className="font-headline text-title-lg text-light-primary">
                    Pro Plan — Rs. 2,500 / month
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                    Unlimited WhatsApp broadcasts, multi-staff access, and automated
                    payment receipt verification.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    updateSettings({
                      planName:
                        settings.planName === 'Pro Plan' ? 'Free Plan' : 'Pro Plan',
                    });
                    setSupportModal(null);
                  }}
                  className="w-full px-4 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer"
                >
                  {settings.planName === 'Pro Plan'
                    ? 'Switch to Free Plan'
                    : 'Activate Pro Plan'}
                </button>
              </div>
            )}

            {supportModal === 'contact' &&
              (supportSubmitted ? (
                <div className="p-4 rounded bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-md text-center">
                  Support request received! Our Lahore onboarding team will message you on
                  WhatsApp shortly.
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSupportSubmitted(true);
                  }}
                  className="flex flex-col gap-3"
                >
                  <div>
                    <label className="block font-label text-label-md mb-1">Topic</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., WhatsApp Business API connection"
                      className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
                    />
                  </div>
                  <div>
                    <label className="block font-label text-label-md mb-1">Message</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Describe how we can help..."
                      className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded bg-light-tertiary text-light-on-tertiary font-label text-label-md cursor-pointer"
                  >
                    Send Message
                  </button>
                </form>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
