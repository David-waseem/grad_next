'use client';

import { useState, useEffect } from 'react';
import { Category, getCategories, createCategory, updateCategory, deleteCategory } from '@/lib/services/categoryService';

export const useCategories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all categories
  const fetchCategories = async () => {
    try {
      console.log('useCategories: Starting to fetch categories...');
      setLoading(true);
      setError(null);
      const data = await getCategories();
      console.log('useCategories: Categories fetched successfully:', data);
      setCategories(data);
    } catch (err) {
      console.error('useCategories: Error fetching categories:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch categories');
    } finally {
      setLoading(false);
    }
  };

  // Create a new category
  const addCategory = async (categoryData: Omit<Category, 'categoryId' | 'createdAt' | 'updatedAt'>) => {
    try {
      setError(null);
      const newCategoryId = await createCategory(categoryData);
      await fetchCategories(); // Refresh the list
      return newCategoryId;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create category');
      throw err;
    }
  };

  // Update a category
  const editCategory = async (categoryId: string, categoryData: Partial<Category>) => {
    try {
      setError(null);
      await updateCategory(categoryId, categoryData);
      await fetchCategories(); // Refresh the list
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update category');
      throw err;
    }
  };

  // Delete a category
  const removeCategory = async (categoryId: string) => {
    try {
      setError(null);
      await deleteCategory(categoryId);
      await fetchCategories(); // Refresh the list
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete category');
      throw err;
    }
  };

  // Load categories on mount
  useEffect(() => {
    console.log('useCategories: Component mounted, fetching categories...');
    fetchCategories();
  }, []);

  return {
    categories,
    loading,
    error,
    fetchCategories,
    addCategory,
    editCategory,
    removeCategory
  };
};
