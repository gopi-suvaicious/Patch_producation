import React, { useEffect, useState } from 'react';
import { ImagePlus, Trash2, X } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/sampleData';
import type { Product, ProductCategory } from '../types';

interface ProductModalProps {
  isOpen: boolean;
  editingProduct: Product | null;
  onClose: () => void;
  onSave: (productData: Omit<Product, 'id' | 'updatedAt'>, existingId?: string) => void;
  onDelete?: (id: string) => void;
}

const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80';

export const ProductModal: React.FC<ProductModalProps> = ({
  isOpen,
  editingProduct,
  onClose,
  onSave,
  onDelete,
}) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Brownies');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [available, setAvailable] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingProduct) {
      setName(editingProduct.name);
      setCategory(editingProduct.category);
      setPrice(String(editingProduct.price));
      setDescription(editingProduct.description);
      setImage(editingProduct.image);
      setAvailable(editingProduct.available);
    } else {
      setName('');
      setCategory('Brownies');
      setPrice('');
      setDescription('');
      setImage('');
      setAvailable(true);
    }
    setError('');
  }, [editingProduct, isOpen]);

  if (!isOpen) return null;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const numericPrice = Number(price);

    if (!trimmedName) {
      setError('Product name is required.');
      return;
    }
    if (Number.isNaN(numericPrice) || numericPrice <= 0) {
      setError('Please enter a valid selling price.');
      return;
    }

    onSave(
      {
        name: trimmedName,
        category,
        price: numericPrice,
        description: description.trim(),
        image: image.trim() || DEFAULT_IMAGE,
        available,
      },
      editingProduct?.id
    );
    onClose();
  };

  const editableCategories = PRODUCT_CATEGORIES.filter(
    (c): c is ProductCategory => c !== 'All Categories'
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div className="w-full max-w-lg bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-[var(--border-color)] flex items-center justify-between">
          <h2 id="product-modal-title" className="text-lg font-bold text-[var(--text-primary)]">
            {editingProduct ? 'Edit Product' : 'Add New Product'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
          {error && (
            <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-xs text-red-300">
              {error}
            </div>
          )}

          {/* Product Image Preview & Upload */}
          <div className="space-y-2">
            <label className="block text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">
              Product Image
            </label>
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-xl bg-[var(--bg-input)] border border-[var(--border-color)] overflow-hidden shrink-0 flex items-center justify-center">
                {image ? (
                  <img src={image} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <ImagePlus className="w-6 h-6 text-[var(--text-secondary)]" />
                )}
              </div>
              <div className="flex-1 space-y-2">
                <input
                  type="url"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="Paste image URL..."
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent-primary)]"
                />
                <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--bg-hover)] hover:opacity-90 text-xs font-medium text-[var(--text-primary)] cursor-pointer transition-colors">
                  <ImagePlus className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                  <span>Upload Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Product Name */}
          <div className="space-y-1.5">
            <label htmlFor="product-name" className="block text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">
              Product Name
            </label>
            <input
              id="product-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Classic Brownie"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent-primary)]"
            />
          </div>

          {/* Category & Price */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="product-category" className="block text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">
                Category
              </label>
              <select
                id="product-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as ProductCategory)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
              >
                {editableCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="product-price" className="block text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">
                Selling Price (₹)
              </label>
              <input
                id="product-price"
                type="number"
                min="1"
                step="1"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="120"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent-primary)]"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label htmlFor="product-description" className="block text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">
              Description
            </label>
            <textarea
              id="product-description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short production or recipe note..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent-primary)] resize-none"
            />
          </div>

          {/* Availability Toggle */}
          <div className="flex items-center justify-between pt-1">
            <div>
              <p className="text-sm font-medium text-[var(--text-primary)]">Product Availability</p>
              <p className="text-xs text-[var(--text-secondary)]">Enable or disable for today&apos;s production</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={available}
              onClick={() => setAvailable((prev) => !prev)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                available ? 'bg-[var(--accent-primary)]' : 'bg-[var(--border-color)]'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  available ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-[var(--border-color)] flex items-center justify-between gap-3">
            {editingProduct && onDelete ? (
              <button
                type="button"
                onClick={() => {
                  onDelete(editingProduct.id);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-red-500/15 hover:bg-red-500/25 text-red-500 text-sm font-medium transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete</span>
              </button>
            ) : (
              <div />
            )}

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-[var(--bg-hover)] hover:opacity-90 text-sm font-medium text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                {editingProduct ? 'Save Changes' : 'Add Product'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
