import mongoose from 'mongoose';

const connectDb = async (uri: string): Promise<boolean> => {
  if (!uri) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('MONGODB_URI must be defined in production.');
    }

    console.warn('MONGODB_URI is not set. API is using curated local data.');
    return false;
  }

  try {
    const connection = await mongoose.connect(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5_000,
    });

    console.info(`MongoDB connected: ${connection.connection.host}`);
    return true;
  } catch (error) {
    if (process.env.NODE_ENV === 'production') throw error;

    console.warn('MongoDB is unavailable. API is using curated local data.');
    return false;
  }
};

export default connectDb;
