export type NavTab = 'dashboard' | 'catalogue' | 'production' | 'stock';

export type CatalogueSubTab = 'products' | 'routines';

export type ProductCategory = 'Brownies' | 'Cakes' | 'Cookies' | 'Pastries' | 'Coffee & Beverages';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  description: string;
  image: string;
  available: boolean;
  updatedAt: string;
}

export interface ProductionRoutine {
  id: string;
  name: string;
  productCount: number;
  lastUpdated: string;
  shift: string;
}

export interface RecentActivity {
  id: string;
  action: string;
  item: string;
  quantity: string;
  time: string;
  status: 'Completed' | 'In Progress' | 'Scheduled';
}
