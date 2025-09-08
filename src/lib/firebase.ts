import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCRJXcUIBw_yAxd3ANe9BD0mSIktiQdVg0",
  authDomain: "pick-and-pay-139f1.firebaseapp.com",
  databaseURL: "https://pick-and-pay-139f1-default-rtdb.firebaseio.com",
  projectId: "pick-and-pay-139f1",
  storageBucket: "pick-and-pay-139f1.firebasestorage.app",
  messagingSenderId: "145822700099",
  appId: "1:145822700099:web:23ae14bbd116d9108e3af6",
  measurementId: "G-KJBJ5384P3"
};

// Debug: Log configuration (remove in production)
console.log('Firebase Config:', {
  apiKey: firebaseConfig.apiKey ? 'Set' : 'Missing',
  authDomain: firebaseConfig.authDomain ? 'Set' : 'Missing',
  projectId: firebaseConfig.projectId ? 'Set' : 'Missing',
  storageBucket: firebaseConfig.storageBucket ? 'Set' : 'Missing',
  messagingSenderId: firebaseConfig.messagingSenderId ? 'Set' : 'Missing',
  appId: firebaseConfig.appId ? 'Set' : 'Missing'
});

// Check if all required config values are present
const requiredFields = ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId'];
const missingFields = requiredFields.filter(field => !firebaseConfig[field as keyof typeof firebaseConfig]);

if (missingFields.length > 0) {
  console.error('Missing Firebase configuration:', missingFields);
  console.error('Please create a .env.local file with your Firebase configuration');
}

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

export default app;
