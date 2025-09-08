# Firestore Integration Setup Guide

This guide will help you set up Firebase Firestore for the Pick and Pay Admin application.

## Prerequisites

1. A Firebase project (create one at [Firebase Console](https://console.firebase.google.com/))
2. Node.js and npm installed

## Setup Steps

### 1. Install Dependencies

The Firebase SDK has already been installed. If you need to reinstall:

```bash
npm install firebase
```

### 2. Firebase Configuration

1. Go to your Firebase Console
2. Select your project
3. Click on the gear icon (⚙️) next to "Project Overview"
4. Select "Project settings"
5. Scroll down to "Your apps" section
6. Click on the web app icon (</>)
7. Register your app if you haven't already
8. Copy the configuration object

### 3. Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id_here
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id_here
```

Replace the values with your actual Firebase configuration.

### 4. Firestore Database Setup

1. In Firebase Console, go to "Firestore Database"
2. Click "Create database"
3. Choose "Start in test mode" for development (you can add security rules later)
4. Select a location for your database
5. Click "Done"

### 5. Security Rules (Optional but Recommended)

In the Firestore Database section, go to "Rules" and update the rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read/write access to all users under any document
    // WARNING: This is for development only. Add proper authentication for production.
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

**Important**: For production, implement proper authentication and more restrictive rules.

## Features Implemented

### Categories Management
- ✅ Create new categories
- ✅ View all categories
- ✅ Edit existing categories
- ✅ Delete categories
- ✅ Real-time updates

### Products Management
- ✅ Create new products
- ✅ View all products
- ✅ Edit existing products
- ✅ Delete products
- ✅ Search products by name/description
- ✅ Filter by category
- ✅ Real-time updates

### Data Structure

#### Categories Collection
```javascript
{
  categoryId: "auto-generated",
  name: "Category Name",
  description: "Category description",
  iconURL: "https://example.com/icon.png",
  createdAt: "timestamp",
  updatedAt: "timestamp"
}
```

#### Products Collection
```javascript
{
  productId: "auto-generated",
  name: "Product Name",
  description: "Product description",
  price: 29.99,
  category: "category_id_reference",
  imageURL: "https://example.com/image.jpg",
  rating: 4.5,
  stock: 100,
  tags: ["tag1", "tag2"],
  timestamp: "timestamp",
  createdAt: "timestamp",
  updatedAt: "timestamp"
}
```

## Usage

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Navigate to `/admin/categories` to manage categories
3. Navigate to `/admin/products` to manage products

## Troubleshooting

### Common Issues

1. **Firebase not initialized**: Check your environment variables are correctly set
2. **Permission denied**: Ensure your Firestore rules allow read/write access
3. **Network errors**: Check your internet connection and Firebase project status

### Debug Mode

To enable debug logging, add this to your browser console:
```javascript
localStorage.setItem('debug', 'firebase:*');
```

## Next Steps

1. Implement user authentication
2. Add image upload functionality
3. Implement pagination for large datasets
4. Add advanced search and filtering
5. Implement real-time notifications
6. Add data export functionality
