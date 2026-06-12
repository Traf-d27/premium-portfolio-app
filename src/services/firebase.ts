import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// TODO: Replace these placeholder values with your actual Firebase project config.
// You can find these in the Firebase Console under Project Settings > General > Your apps.
const firebaseConfig = {
  apiKey: "AIzaSyDummyKey1234567890",
  authDomain: "your-portfolio-app.firebaseapp.com",
  projectId: "your-portfolio-app",
  storageBucket: "your-portfolio-app.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abc123def456ghi789",
  measurementId: "G-DUMMYID123"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);
