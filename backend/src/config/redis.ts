import { createClient, RedisClientType } from 'redis';
import dotenv from 'dotenv';

dotenv.config();

let redisClient: RedisClientType | null = null;

export const connectRedis = async () => {
  return Promise.race([
    (async () => {
      try {
        redisClient = createClient({
          url: process.env.REDIS_URL || 'redis://localhost:6379',
          socket: {
            connectTimeout: 2000,
            reconnectStrategy: false, // Don't retry
          },
        });

        redisClient.on('error', () => {
          // Silently ignore Redis errors when it's optional
        });

        redisClient.on('connect', () => {
          console.log('✓ Redis connected');
        });

        await redisClient.connect();
      } catch (error) {
        // Redis is optional, don't throw
        redisClient = null;
        throw error; // Throw to trigger timeout
      }
    })(),
    new Promise((_, reject) => 
      setTimeout(() => reject(new Error('Redis connection timeout')), 3000)
    ),
  ]).catch(() => {
    // Timeout or error - Redis is optional
    redisClient = null;
  });
};

export const getRedisClient = () => redisClient;

export default redisClient;
