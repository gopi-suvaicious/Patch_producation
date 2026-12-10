import { INITIAL_PRODUCTS, INITIAL_ROUTINES } from '../data/sampleData';
import type { Product, ProductionRoutine } from '../types';

const PRODUCTS_STORAGE_KEY = 'suvaicious_products_v1';
const ROUTINES_STORAGE_KEY = 'suvaicious_routines_v1';

export function loadProducts(): Product[] {
  try {
    const raw = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(INITIAL_PRODUCTS));
      return INITIAL_PRODUCTS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_PRODUCTS;
  } catch {
    return INITIAL_PRODUCTS;
  }
}

export function saveProducts(products: Product[]): void {
  try {
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

export function loadRoutines(): ProductionRoutine[] {
  try {
    const raw = localStorage.getItem(ROUTINES_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(ROUTINES_STORAGE_KEY, JSON.stringify(INITIAL_ROUTINES));
      return INITIAL_ROUTINES;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_ROUTINES;
  } catch {
    return INITIAL_ROUTINES;
  }
}
