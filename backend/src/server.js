import dotenv from 'dotenv';
dotenv.config();
import app from './app.js';
import db from './config/db.js';

const port = process.env.PORT || 5000;
try {
  await db.query('SELECT 1');
  console.log('MySQL connected.');
  app.listen(port, () => console.log(`ShopEase API running at http://localhost:${port}`));
} catch (error) {
  console.error('Could not connect to MySQL:', error.message);
  process.exit(1);
}
