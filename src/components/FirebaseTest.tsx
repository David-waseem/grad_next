'use client';

import { useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, addDoc, getDocs } from 'firebase/firestore';

export default function FirebaseTest() {
  const [status, setStatus] = useState<string>('Not tested');
  const [loading, setLoading] = useState(false);

  const testConnection = async () => {
    setLoading(true);
    setStatus('Testing connection...');
    
    try {
      // Test write operation
      const testCollection = collection(db, 'test');
      const docRef = await addDoc(testCollection, {
        message: 'Firebase connection test',
        timestamp: new Date()
      });
      
      // Test read operation
      const querySnapshot = await getDocs(testCollection);
      
      setStatus(`✅ Connection successful! Created document: ${docRef.id}, Found ${querySnapshot.size} documents`);
    } catch (error) {
      console.error('Firebase test error:', error);
      setStatus(`❌ Connection failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Firebase Connection Test
      </h3>
      
      <div className="space-y-4">
        <button
          onClick={testConnection}
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Testing...' : 'Test Firebase Connection'}
        </button>
        
        <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            <strong>Status:</strong> {status}
          </p>
        </div>
        
        <div className="text-xs text-gray-500 dark:text-gray-400">
          <p>This test will:</p>
          <ul className="list-disc list-inside mt-1 space-y-1">
            <li>Create a test document in Firestore</li>
            <li>Read documents from the test collection</li>
            <li>Verify both read and write operations work</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
