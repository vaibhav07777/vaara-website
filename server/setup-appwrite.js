import { Client, Databases, Storage } from 'node-appwrite';

// Initialize Appwrite Client
const client = new Client();
const databases = new Databases(client);
const storage = new Storage(client);

client
  .setEndpoint('https://fra.cloud.appwrite.io/v1')
  .setProject('vaara') // Replace with your project ID
  .setKey('standard_8cf725bb61d652b747c8b1719ea2a614b184377593028cbadc4aa58c0bd74614bade7b55d708685fa375cd61d70664ab2a5abba832ac6f22048ebda70acc6b3b304c494926b768705b92d524f73d16ffb994502c3301c25391e4dfe52b0e2a111eb4045f20aa4f59371c8db4aee2e0d089f4371341884277e35761098d0888a1'); // Replace with your API key

const DATABASE_ID = 'vaara-database';

async function setupAppwrite() {
  try {
    console.log('🚀 Starting Appwrite setup...');

    // 1. Create Database
    try {
      await databases.create(DATABASE_ID, 'Vaara Database');
      console.log('✅ Database created');
    } catch (error) {
      if (error.code === 409) {
        console.log('ℹ️  Database already exists');
      } else {
        console.error('❌ Error creating database:', error.message);
      }
    }

    await new Promise(resolve => setTimeout(resolve, 2000));

    // 2. Create Products Collection
    try {
      await databases.createCollection(DATABASE_ID, 'products', 'Products');
      console.log('✅ Products collection created');

      await new Promise(resolve => setTimeout(resolve, 1000));

      // Add attributes - FIXED: No default values for required fields
      await databases.createStringAttribute(DATABASE_ID, 'products', 'title', 255, true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await databases.createStringAttribute(DATABASE_ID, 'products', 'description', 5000, false);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await databases.createIntegerAttribute(DATABASE_ID, 'products', 'basePrice', true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await databases.createStringAttribute(DATABASE_ID, 'products', 'category', 100, true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await databases.createStringAttribute(DATABASE_ID, 'products', 'imageUrl', 500, true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await databases.createFloatAttribute(DATABASE_ID, 'products', 'rating', false);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await databases.createIntegerAttribute(DATABASE_ID, 'products', 'reviews', false);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Boolean attributes with default values (not required)
      await databases.createBooleanAttribute(DATABASE_ID, 'products', 'inStock', false, true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await databases.createBooleanAttribute(DATABASE_ID, 'products', 'featured', false, false);
      
      console.log('✅ Products attributes created');
    } catch (error) {
      if (error.code === 409) {
        console.log('ℹ️  Products collection already exists');
      } else {
        console.error('❌ Error creating products collection:', error.message);
      }
    }

    await new Promise(resolve => setTimeout(resolve, 2000));

    // 3. Create Orders Collection
    try {
      await databases.createCollection(DATABASE_ID, 'orders', 'Orders');
      console.log('✅ Orders collection created');

      await new Promise(resolve => setTimeout(resolve, 1000));

      await databases.createStringAttribute(DATABASE_ID, 'orders', 'orderId', 50, true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await databases.createStringAttribute(DATABASE_ID, 'orders', 'userId', 50, true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await databases.createStringAttribute(DATABASE_ID, 'orders', 'customerName', 255, true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await databases.createStringAttribute(DATABASE_ID, 'orders', 'customerEmail', 255, true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await databases.createStringAttribute(DATABASE_ID, 'orders', 'customerPhone', 20, false);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await databases.createStringAttribute(DATABASE_ID, 'orders', 'items', 10000, true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await databases.createIntegerAttribute(DATABASE_ID, 'orders', 'totalAmount', true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await databases.createStringAttribute(DATABASE_ID, 'orders', 'status', 50, true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await databases.createStringAttribute(DATABASE_ID, 'orders', 'shippingAddress', 1000, true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await databases.createStringAttribute(DATABASE_ID, 'orders', 'trackingNumber', 100, false);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await databases.createDatetimeAttribute(DATABASE_ID, 'orders', 'orderDate', true);

      console.log('✅ Orders attributes created');
    } catch (error) {
      if (error.code === 409) {
        console.log('ℹ️  Orders collection already exists');
      } else {
        console.error('❌ Error creating orders collection:', error.message);
      }
    }

    await new Promise(resolve => setTimeout(resolve, 2000));

    // 4. Create Custom Uploads Collection
    try {
      await databases.createCollection(DATABASE_ID, 'custom-uploads', 'Custom Uploads');
      console.log('✅ Custom Uploads collection created');

      await new Promise(resolve => setTimeout(resolve, 1000));

      await databases.createStringAttribute(DATABASE_ID, 'custom-uploads', 'userId', 50, true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await databases.createStringAttribute(DATABASE_ID, 'custom-uploads', 'fileName', 255, true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await databases.createStringAttribute(DATABASE_ID, 'custom-uploads', 'fileType', 50, true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await databases.createIntegerAttribute(DATABASE_ID, 'custom-uploads', 'fileSize', true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await databases.createStringAttribute(DATABASE_ID, 'custom-uploads', 'fileUrl', 500, true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await databases.createStringAttribute(DATABASE_ID, 'custom-uploads', 'storageId', 100, true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await databases.createStringAttribute(DATABASE_ID, 'custom-uploads', 'selectedSize', 20, false);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await databases.createIntegerAttribute(DATABASE_ID, 'custom-uploads', 'quantity', false);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await databases.createIntegerAttribute(DATABASE_ID, 'custom-uploads', 'price', false);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await databases.createStringAttribute(DATABASE_ID, 'custom-uploads', 'status', 50, true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await databases.createDatetimeAttribute(DATABASE_ID, 'custom-uploads', 'uploadDate', true);

      console.log('✅ Custom Uploads attributes created');
    } catch (error) {
      if (error.code === 409) {
        console.log('ℹ️  Custom Uploads collection already exists');
      } else {
        console.error('❌ Error creating custom uploads collection:', error.message);
      }
    }

    await new Promise(resolve => setTimeout(resolve, 2000));

    // 5. Create Storage Buckets - FIXED: Simplified parameters
    try {
      await storage.createBucket(
        'product-images',
        'Product Images'
      );
      console.log('✅ Product Images bucket created');
    } catch (error) {
      if (error.code === 409) {
        console.log('ℹ️  Product Images bucket already exists');
      } else {
        console.error('❌ Error creating product images bucket:', error.message);
      }
    }

    try {
      await storage.createBucket(
        'custom-files',
        'Custom Files'
      );
      console.log('✅ Custom Files bucket created');
    } catch (error) {
      if (error.code === 409) {
        console.log('ℹ️  Custom Files bucket already exists');
      } else {
        console.error('❌ Error creating custom files bucket:', error.message);
      }
    }

    try {
      await storage.createBucket(
        'logos',
        'Logos'
      );
      console.log('✅ Logos bucket created');
    } catch (error) {
      if (error.code === 409) {
        console.log('ℹ️  Logos bucket already exists');
      } else {
        console.error('❌ Error creating logos bucket:', error.message);
      }
    }

    console.log('');
    console.log('🎉 Appwrite setup completed successfully!');
    console.log('✅ All collections and buckets are ready!');
    console.log('');
    console.log('📋 What was created:');
    console.log('   - Database: vaara-database');
    console.log('   - Collections: products, orders, custom-uploads');
    console.log('   - Storage Buckets: product-images, custom-files, logos');
    console.log('');

  } catch (error) {
    console.error('❌ Fatal error during setup:', error);
  }
}

// Run the setup
setupAppwrite();