import React, { useMemo, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/sampleData';
import type { Product, ProductionRoutine } from '../types';
import { CategoryFilterDropdown } from './CategoryFilterDropdown';
import { ProductCard } from './ProductCard';
import { ProductModal } from './ProductModal';
import { ProductionRoutinesTab } from './ProductionRoutinesTab';

interface CataloguePageProps {
  products: Product[];
  routines: ProductionRoutine[];
  onSaveProduct: (data: Omit<Product, 'id' | 'updatedAt'>, existingId?: string) => void;
  onToggleAvailability: (id: string) => void;
  onDeleteProduct: (id: string) => void;
}

export const CataloguePage: React.FC<CataloguePageProps> = ({
  products,
  routines,
  onSaveProduct,
  onToggleAvailability,
  onDeleteProduct,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All Categories');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());
      const matchesCategory =
        selectedCategory === 'All Categories' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchQuery, selectedCategory]);

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (product: Product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 space-y-10">
      {/* Section 1: Product Catalogue */}
      <section aria-label="Product Catalogue" className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              Product Catalogue
            </h1>
            <p className="text-sm text-[var(--text-secondary)] mt-0.5">
              Manage bakery &amp; coffee shop items and availability
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpenAddModal}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold transition-colors shadow-lg shadow-[var(--accent-primary)]/20 cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </button>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[var(--text-secondary)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products by name..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent-primary)]"
            />
          </div>

          <CategoryFilterDropdown
            categories={PRODUCT_CATEGORIES}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            products={products}
          />
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-12 text-center">
            <p className="text-base font-semibold text-[var(--text-primary)]">No products found</p>
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              Try adjusting your search or category filter, or add a new product.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                editMode={false}
                onEdit={handleOpenEditModal}
                onToggleAvailability={onToggleAvailability}
                onDelete={onDeleteProduct}
              />
            ))}
          </div>
        )}
      </section>

      {/* Divider */}
      <div className="border-t border-[var(--border-color)]" />

      {/* Section 2: Production Routines */}
      <section aria-label="Production Routines">
        <ProductionRoutinesTab routines={routines} />
      </section>

      {/* Add / Edit Product Modal */}
      <ProductModal
        isOpen={isModalOpen}
        editingProduct={editingProduct}
        onClose={() => setIsModalOpen(false)}
        onSave={onSaveProduct}
        onDelete={onDeleteProduct}
      />
    </div>
  );
};
