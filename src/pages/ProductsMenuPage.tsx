import React, { useState } from 'react';
import { ASSETS } from '../data/initialData';
import { useStore } from '../context/StoreContext';
import { Product, ProductAvailability, ProductCategory } from '../types';
import { SafeImage } from '../components/SafeImage';

const CATEGORIES: ('All' | ProductCategory)[] = [
  'All',
  'Cakes',
  'Cupcakes & Brownies',
  'Cookies & Donuts',
  'Dessert Boxes',
];

export function ProductsMenuPage() {
  const { products, addProduct, updateProduct, deleteProduct, globalSearch } =
    useStore();

  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>(
    'All'
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Cakes');
  const [prepTime, setPrepTime] = useState('24 hrs');
  const [availability, setAvailability] = useState<ProductAvailability>('Available');
  const [cakeSize, setCakeSize] = useState('');
  const [flavourFrosting, setFlavourFrosting] = useState('');
  const [customInstructions, setCustomInstructions] = useState('');

  const q = globalSearch.trim().toLowerCase();

  const filteredProducts = products.filter((p) => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const openAddModal = () => {
    setEditingProduct(null);
    setName('');
    setDescription('');
    setPrice('');
    setCategory('Cakes');
    setPrepTime('24 hrs');
    setAvailability('Available');
    setCakeSize('');
    setFlavourFrosting('');
    setCustomInstructions('');
    setModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setName(product.name);
    setDescription(product.description);
    setPrice(String(product.price));
    setCategory(product.category);
    setPrepTime(product.prepTime);
    setAvailability(product.availability);
    setCakeSize(product.cakeSize || '');
    setFlavourFrosting(product.flavourFrosting || '');
    setCustomInstructions(product.customInstructions || '');
    setModalOpen(true);
  };

  const getCategoryDefaultImage = (cat: ProductCategory) => {
    switch (cat) {
      case 'Cakes':
        return ASSETS.chocolateFudgeCake;
      case 'Cupcakes & Brownies':
        return ASSETS.fudgyBrownies;
      case 'Cookies & Donuts':
        return ASSETS.chocolateChipCookies;
      case 'Dessert Boxes':
        return ASSETS.assortedDessertBox;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const badgeLabel =
      category === 'Cupcakes & Brownies'
        ? 'Brownies'
        : category === 'Cookies & Donuts'
        ? 'Cookies'
        : category;

    if (editingProduct) {
      updateProduct(editingProduct.id, {
        name: name.trim(),
        description: description.trim(),
        price: Number(price) || editingProduct.price,
        category,
        badgeLabel,
        prepTime: prepTime.trim() || '24 hrs',
        availability,
        cakeSize: cakeSize.trim(),
        flavourFrosting: flavourFrosting.trim(),
        customInstructions: customInstructions.trim(),
      });
    } else {
      addProduct({
        name: name.trim(),
        description:
          description.trim() ||
          'Freshly baked to order at The Buttercream Bakery.',
        price: Number(price) || 1500,
        category,
        badgeLabel,
        prepTime: prepTime.trim() || '24 hrs',
        availability,
        image: getCategoryDefaultImage(category),
        cakeSize: cakeSize.trim(),
        flavourFrosting: flavourFrosting.trim(),
        customInstructions: customInstructions.trim(),
      });
    }
    setModalOpen(false);
  };

  const getAvailabilityClass = (avail: ProductAvailability) => {
    if (avail === 'Available') {
      return 'bg-light-tertiary-container text-light-on-tertiary-container';
    }
    if (avail === 'Made to Order') {
      return 'bg-warning-container text-on-warning-container';
    }
    return 'bg-light-error-container text-light-on-error-container';
  };

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Products &amp; Bakery Menu
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Manage The Buttercream Bakery catalog shared automatically on WhatsApp.
          </p>
        </div>
        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center gap-gutter-sm px-4 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-chatkart-purple font-label text-label-lg shadow-sm cursor-pointer whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            add
          </span>
          <span>Add New Product</span>
        </button>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat;
          const label = cat === 'All' ? `All Items (${products.length})` : cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full font-label text-label-md cursor-pointer whitespace-nowrap transition-colors ${
                isActive
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-10 text-center">
          <p className="font-body text-body-md text-light-on-surface-variant">
            No bakery items match your filter.
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className="mt-3 px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer"
          >
            Show All Items
          </button>
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden shadow-sm flex flex-col justify-between"
            >
              <div>
                <SafeImage
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4 flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-label text-label-md text-bakery-cocoa ${
                        product.badgeBlush
                          ? 'bg-bakery-blush'
                          : 'bg-bakery-cream border border-bakery-beige'
                      }`}
                    >
                      {product.badgeLabel}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-label text-label-md ${getAvailabilityClass(
                        product.availability
                      )}`}
                    >
                      {product.availability}
                    </span>
                  </div>
                  <h2 className="font-title text-title-md text-light-on-surface">
                    {product.name}
                  </h2>
                  <div className="font-headline text-title-lg text-light-primary tabular-nums">
                    Rs. {product.price.toLocaleString()}
                  </div>
                </div>
              </div>
              <div className="px-4 py-3 border-t border-light-outline-variant flex items-center justify-between gap-2 bg-light-surface-container-low/50">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Prep: {product.prepTime}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEditModal(product)}
                    className="px-3 py-1 rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md text-light-on-surface hover:border-light-primary cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteProduct(product.id)}
                    className="px-3 py-1 rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md text-light-error hover:bg-light-error-container cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}

      {/* Add / Edit Product Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-dark-navy/40 flex items-center justify-center p-4 z-50">
          <div className="w-full max-w-2xl rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-6 shadow-xl flex flex-col gap-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                {editingProduct ? 'Edit Bakery Product' : 'Add New Bakery Product'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="w-8 h-8 rounded border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block font-label text-label-md text-light-on-surface mb-1">
                  Product Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Belgian Chocolate Bento Cake"
                  className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-label text-label-md text-light-on-surface mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Rich Belgian dark chocolate sponge with silky buttercream..."
                  className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
                />
              </div>
              <div>
                <label className="block font-label text-label-md text-light-on-surface mb-1">
                  Price (Rs.)
                </label>
                <input
                  type="number"
                  required
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="2500"
                  className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
                />
              </div>
              <div>
                <label className="block font-label text-label-md text-light-on-surface mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ProductCategory)}
                  className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
                >
                  <option value="Cakes">Cakes</option>
                  <option value="Cupcakes & Brownies">Cupcakes &amp; Brownies</option>
                  <option value="Cookies & Donuts">Cookies &amp; Donuts</option>
                  <option value="Dessert Boxes">Dessert Boxes</option>
                </select>
              </div>
              <div>
                <label className="block font-label text-label-md text-light-on-surface mb-1">
                  Preparation Time
                </label>
                <input
                  type="text"
                  value={prepTime}
                  onChange={(e) => setPrepTime(e.target.value)}
                  placeholder="24 hours"
                  className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
                />
              </div>
              <div>
                <label className="block font-label text-label-md text-light-on-surface mb-1">
                  Availability
                </label>
                <select
                  value={availability}
                  onChange={(e) =>
                    setAvailability(e.target.value as ProductAvailability)
                  }
                  className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-body-md"
                >
                  <option value="Available">Available</option>
                  <option value="Made to Order">Made to Order</option>
                  <option value="Out of Stock">Out of Stock</option>
                </select>
              </div>
              <div className="sm:col-span-2 p-3 rounded bg-bakery-cream border border-bakery-beige grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2 font-label text-label-md text-bakery-cocoa">
                  Custom Cake Options
                </div>
                <div>
                  <label className="block font-body text-body-sm text-light-on-surface-variant mb-1">
                    Cake Size
                  </label>
                  <input
                    type="text"
                    value={cakeSize}
                    onChange={(e) => setCakeSize(e.target.value)}
                    placeholder="1 lb, 2 lb, 3 lb"
                    className="w-full px-3 py-1.5 rounded border border-bakery-beige bg-light-surface-container-lowest text-body-sm"
                  />
                </div>
                <div>
                  <label className="block font-body text-body-sm text-light-on-surface-variant mb-1">
                    Flavour &amp; Frosting
                  </label>
                  <input
                    type="text"
                    value={flavourFrosting}
                    onChange={(e) => setFlavourFrosting(e.target.value)}
                    placeholder="Dark Fudge / Swiss Meringue"
                    className="w-full px-3 py-1.5 rounded border border-bakery-beige bg-light-surface-container-lowest text-body-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-body text-body-sm text-light-on-surface-variant mb-1">
                    Custom Message &amp; Design Instructions
                  </label>
                  <input
                    type="text"
                    value={customInstructions}
                    onChange={(e) => setCustomInstructions(e.target.value)}
                    placeholder="Allow customer birthday message + pastel piping"
                    className="w-full px-3 py-1.5 rounded border border-bakery-beige bg-light-surface-container-lowest text-body-sm"
                  />
                </div>
              </div>
              <div className="sm:col-span-2 flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded border border-light-outline-variant font-label text-label-md text-light-on-surface cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
