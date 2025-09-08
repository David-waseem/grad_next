import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../firebase';

export interface Category {
  categoryId?: string;
  name: string;
  description: string;
  iconURL: string;
  createdAt?: any;
  updatedAt?: any;
}

const COLLECTION_NAME = 'categories';

// Get all categories
export const getCategories = async (): Promise<Category[]> => {
  try {
    console.log('Fetching categories from Firestore...');
    const q = query(collection(db, COLLECTION_NAME), orderBy('name'));
    const querySnapshot = await getDocs(q);
    console.log('Categories fetched successfully:', querySnapshot.size, 'documents found');
    
    const categories = querySnapshot.docs.map(doc => ({
      categoryId: doc.id,
      ...doc.data()
    })) as Category[];
    
    console.log('Processed categories:', categories);
    return categories;
  } catch (error) {
    console.error('Error getting categories:', error);
    throw error;
  }
};

// Get a single category by ID
export const getCategory = async (categoryId: string): Promise<Category | null> => {
  try {
    const docRef = doc(db, COLLECTION_NAME, categoryId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return {
        categoryId: docSnap.id,
        ...docSnap.data()
      } as Category;
    } else {
      return null;
    }
  } catch (error) {
    console.error('Error getting category:', error);
    throw error;
  }
};

// Create a new category
export const createCategory = async (categoryData: Omit<Category, 'categoryId' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
      ...categoryData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error creating category:', error);
    throw error;
  }
};

// Update a category
export const updateCategory = async (categoryId: string, categoryData: Partial<Category>): Promise<void> => {
  try {
    const docRef = doc(db, COLLECTION_NAME, categoryId);
    await updateDoc(docRef, {
      ...categoryData,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error('Error updating category:', error);
    throw error;
  }
};

// Delete a category
export const deleteCategory = async (categoryId: string): Promise<void> => {
  try {
    const docRef = doc(db, COLLECTION_NAME, categoryId);
    await deleteDoc(docRef);
  } catch (error) {
    console.error('Error deleting category:', error);
    throw error;
  }
};
