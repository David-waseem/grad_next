'use client';

import { useState, useEffect } from 'react';
import { Product, getProducts, createProduct, updateProduct, deleteProduct, searchProducts, getProductsByCategory } from '@/lib/services/productService';

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  // Fetch products by category
  const fetchProductsByCategory = async (categoryId: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await getProductsByCategory(categoryId);
      setProducts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch products by category');
    } finally {
      setLoading(false);
    }
  };

  // Search products
  const searchProductsByTerm = async (searchTerm: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await searchProducts(searchTerm);
      setProducts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search products');
    } finally {
      setLoading(false);
    }
  };

  // Create a new product
  const addProduct = async (productData: Omit<Product, 'productId' | 'timestamp' | 'createdAt' | 'updatedAt'>) => {
    try {
      setError(null);
      const newProductId = await createProduct(productData);
      await fetchProducts(); // Refresh the list
      return newProductId;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create product');
      throw err;
    }
  };

  // Update a product
  const editProduct = async (productId: string, productData: Partial<Product>) => {
    try {
      setError(null);
      await updateProduct(productId, productData);
      await fetchProducts(); // Refresh the list
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update product');
      throw err;
    }
  };

  // Delete a product
  const removeProduct = async (productId: string) => {
    try {
      setError(null);
      await deleteProduct(productId);
      await fetchProducts(); // Refresh the list
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete product');
      throw err;
    }
  };

  // Load products on mount
  useEffect(() => {
    fetchProducts();
  }, []);

  return {
    products,
    loading,
    error,
    fetchProducts,
    fetchProductsByCategory,
    searchProductsByTerm,
    addProduct,
    editProduct,
    removeProduct
  };
};
