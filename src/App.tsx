import { useEffect, useState } from 'react';
import { ClipboardList, Warehouse } from 'lucide-react';
import { BottomNav } from './components/BottomNav';
import { CataloguePage } from './components/CataloguePage';
import { ComingSoonPage } from './components/ComingSoonPage';
import { DashboardPage } from './components/DashboardPage';
import { LeftSidebar } from './components/LeftSidebar';
import type { NavTab, Product, ProductionRoutine } from './types';
import { loadProducts, loadRoutines, saveProducts } from './utils/storage';

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('suvaicious_theme_v1');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [products, setProducts] = useState<Product[]>(() => loadProducts());
  const [routines] = useState<ProductionRoutine[]>(() => loadRoutines());

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('suvaicious_theme_v1', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    saveProducts(products);
  }, [products]);

  const handleSaveProduct = (
    data: Omit<Product, 'id' | 'updatedAt'>,
    existingId?: string
  ) => {
    const today = new Date().toISOString().split('T')[0];

    if (existingId) {
      setProducts((prev) =>
        prev.map((item) =>
          item.id === existingId ? { ...item, ...data, updatedAt: today } : item
        )
      );
    } else {
      const newProduct: Product = {
        ...data,
        id: `prod-${Date.now()}`,
        updatedAt: today,
      };
      setProducts((prev) => [newProduct, ...prev]);
    }
  };

  const handleToggleAvailability = (id: string) => {
    const today = new Date().toISOString().split('T')[0];
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, available: !item.available, updatedAt: today }
          : item
      )
    );
  };

  const handleDeleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  };

  const isMainSinglePage = activeTab === 'dashboard' || activeTab === 'catalogue';

  useEffect(() => {
    if (!isMainSinglePage) return;
    const catalogueEl = document.getElementById('catalogue-section');
    if (!catalogueEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveTab('catalogue');
          } else if (window.scrollY < catalogueEl.offsetTop - 120) {
            setActiveTab('dashboard');
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(catalogueEl);
    return () => observer.disconnect();
  }, [isMainSinglePage]);

  const handleSelectTab = (tab: NavTab) => {
    setActiveTab(tab);
    if (tab === 'dashboard') {
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 20);
    } else if (tab === 'catalogue') {
      setTimeout(() => {
        const el = document.getElementById('catalogue-section');
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 20);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-primary)] flex transition-colors duration-200">
      <LeftSidebar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        theme={theme}
        onToggleTheme={setTheme}
      />

      <main className="flex-1 min-w-0 md:pl-24">
        {isMainSinglePage && (
          <div>
            <div id="dashboard-section" className="scroll-mt-4">
              <DashboardPage
                products={products}
                routineCount={routines.length}
                onOpenCatalogue={() => handleSelectTab('catalogue')}
              />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="border-t border-[var(--border-color)]" />
            </div>

            <div id="catalogue-section" className="scroll-mt-4">
              <CataloguePage
                products={products}
                routines={routines}
                onSaveProduct={handleSaveProduct}
                onToggleAvailability={handleToggleAvailability}
                onDeleteProduct={handleDeleteProduct}
              />
            </div>
          </div>
        )}

        {activeTab === 'production' && (
          <ComingSoonPage
            title="Batch Production"
            description="Batch production scheduling, kitchen timers, and yield tracking will be implemented in the next phase."
            icon={ClipboardList}
            onGoToCatalogue={() => handleSelectTab('catalogue')}
          />
        )}

        {activeTab === 'stock' && (
          <ComingSoonPage
            title="Stock & Inventory"
            description="Raw ingredient stock levels, low-stock alerts, and supplier tracking will be implemented in a future phase."
            icon={Warehouse}
            onGoToCatalogue={() => handleSelectTab('catalogue')}
          />
        )}
      </main>

      <BottomNav activeTab={activeTab} onSelectTab={handleSelectTab} />
    </div>
  );
}

export default App;
