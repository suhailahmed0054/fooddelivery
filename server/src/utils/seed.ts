import dotenv from 'dotenv';
import connectDb from '../config/db';
import { seedProperties } from '../data/seedProperties';
import { createProperties } from '../services/propertyService';

dotenv.config({ path: '.env.local' });
dotenv.config();

const runSeed = async () => {
  try {
    const uri = process.env.MONGODB_URI;
    const connected = await connectDb(uri ?? '');
    if (!connected) {
      throw new Error('Set MONGODB_URI before running the seed command.');
    }
    await createProperties(seedProperties);
    console.log('Seed complete.');
    process.exit(0);
  } catch (error) {
    console.error('Seed failed.', error);
    process.exit(1);
  }
};

runSeed();
