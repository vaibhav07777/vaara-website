import { Client, Databases, Storage, Account, ID } from 'appwrite';

const client = new Client();

client
  .setEndpoint('https://cloud.appwrite.io/v1')
  .setProject('vaara'); // Your Project ID

export const databases = new Databases(client);
export const storage = new Storage(client);
export const account = new Account(client);

export { client, ID };

// Database ID
export const DATABASE_ID = 'vaara-database';

// Collection IDs
export const COLLECTIONS = {
  PRODUCTS: 'products',
  ORDERS: 'orders',
  CUSTOM_UPLOADS: 'custom-uploads',
};

// Storage Bucket ID
export const BUCKET_ID = 'product-images';

// Helper to get file preview URL
export const getFilePreview = (fileId: string) => {
  return storage.getFilePreview(BUCKET_ID, fileId);
};

// Helper to get file download URL
export const getFileDownload = (fileId: string) => {
  return storage.getFileDownload(BUCKET_ID, fileId);
};

// Product type
export interface Product {
  $id?: string;
  title: string;
  description?: string;
  basePrice: number;
  category: string;
  imageUrl: string;
  rating?: number;
  reviews?: number;
  inStock: boolean;
  featured: boolean;
}

// Order type
export interface Order {
  $id?: string;
  orderId: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  items: string; // JSON stringified
  totalAmount: number;
  status: string;
  shippingAddress: string;
  trackingNumber?: string;
  orderDate: string;
  notes?: string;
}

// Custom Upload type
export interface CustomUpload {
  $id?: string;
  userId: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  fileUrl: string;
  storageId: string;
  selectedSize?: string;
  quantity?: number;
  price?: number;
  status: string;
  uploadDate: string;
}