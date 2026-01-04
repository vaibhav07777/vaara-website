const { Client, Databases, ID } = require('node-appwrite');

// Initialize Appwrite client
const client = new Client();
client
  .setEndpoint('https://cloud.appwrite.io/v1')
  .setProject('vaara')
  .setKey('YOUR_API_KEY_HERE'); // Replace with your API key

const databases = new Databases(client);

const DATABASE_ID = 'vaara-database';
const COLLECTION_ID = 'orders';

async function setupOrdersCollection() {
  console.log('🚀 Starting Appwrite Orders Collection setup...\n');

  try {
    // Create Orders collection
    console.log('📦 Creating Orders collection...');
    try {
      await databases.createCollection(
        DATABASE_ID,
        COLLECTION_ID,
        'Orders'
      );
      console.log('✅ Orders collection created\n');
    } catch (error) {
      if (error.code === 409) {
        console.log('ℹ️  Orders collection already exists\n');
      } else {
        throw error;
      }
    }

    // Create attributes
    console.log('📝 Creating Orders attributes...\n');

    const attributes = [
      { key: 'orderId', type: 'string', size: 100, required: true },
      { key: 'userId', type: 'string', size: 100, required: true },
      { key: 'customerName', type: 'string', size: 255, required: true },
      { key: 'customerEmail', type: 'string', size: 255, required: true },
      { key: 'customerPhone', type: 'string', size: 20, required: false },
      { key: 'shippingAddress', type: 'string', size: 5000, required: true },
      { key: 'items', type: 'string', size: 10000, required: true },
      { key: 'totalAmount', type: 'integer', required: true },
      { key: 'status', type: 'string', size: 50, required: true },
      { key: 'orderDate', type: 'string', size: 100, required: true },
      { key: 'trackingNumber', type: 'string', size: 100, required: false },
      { key: 'notes', type: 'string', size: 1000, required: false },
    ];

    for (const attr of attributes) {
      try {
        if (attr.type === 'integer') {
          await databases.createIntegerAttribute(
            DATABASE_ID,
            COLLECTION_ID,
            attr.key,
            attr.required
          );
        } else {
          await databases.createStringAttribute(
            DATABASE_ID,
            COLLECTION_ID,
            attr.key,
            attr.size,
            attr.required
          );
        }
        console.log(`  ✅ ${attr.key} (${attr.type}${attr.size ? `, ${attr.size}` : ''})`);
        // Wait between attribute creations to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 1500));
      } catch (error) {
        if (error.code === 409) {
          console.log(`  ℹ️  ${attr.key} already exists`);
        } else {
          console.error(`  ❌ Error creating ${attr.key}:`, error.message);
        }
      }
    }

    console.log('\n✅ Setup complete!');
    console.log('\n⚠️  IMPORTANT: Set collection permissions!');
    console.log('   Go to: https://cloud.appwrite.io/console/project-vaara/databases/database-vaara-database/collection-orders');
    console.log('   Settings → Permissions → Add "Any" role with Read, Create, Update, Delete\n');

  } catch (error) {
    console.error('❌ Setup failed:', error);
  }
}

setupOrdersCollection();