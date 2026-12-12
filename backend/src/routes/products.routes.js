import { Router } from 'express';
import db from '../config/db.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();
router.get('/', async (req, res, next) => {
  try {
    const { search = '', category = '' } = req.query;
    const [rows] = await db.execute(
      `SELECT id,name,description,category,price,image_url,stock FROM products
       WHERE name LIKE ? AND category LIKE ? ORDER BY created_at DESC`,
      [`%${search}%`, category ? category : '%']
    );
    res.json({ products: rows });
  } catch (err) { next(err); }
});
router.get('/:id', async (req, res, next) => {
  try {
    const [rows] = await db.execute('SELECT * FROM products WHERE id = ?', [req.params.id]);
    if (!rows[0]) return res.status(404).json({ message: 'Product not found.' });
    res.json({ product: rows[0] });
  } catch (err) { next(err); }
});
router.post('/', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const { name, description = '', category, price, image_url = '', stock = 0 } = req.body;
    if (!name || !category || !Number.isFinite(Number(price)) || Number(price) < 0)
      return res.status(400).json({ message: 'Valid name, category and price are required.' });
    const [result] = await db.execute(
      'INSERT INTO products (name,description,category,price,image_url,stock) VALUES (?,?,?,?,?,?)',
      [name, description, category, Number(price), image_url, Math.max(0, Number(stock))]
    );
    res.status(201).json({ id: result.insertId, message: 'Product created.' });
  } catch (err) { next(err); }
});
router.put('/:id', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const { name, description = '', category, price, image_url = '', stock = 0 } = req.body;
    if (!name || !category || !Number.isFinite(Number(price)) || Number(price) < 0)
      return res.status(400).json({ message: 'Valid name, category and price are required.' });
    const [result] = await db.execute(
      'UPDATE products SET name=?,description=?,category=?,price=?,image_url=?,stock=? WHERE id=?',
      [name, description, category, Number(price), image_url, Math.max(0, Number(stock)), req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ message: 'Product not found.' });
    res.json({ message: 'Product updated.' });
  } catch (err) { next(err); }
});
router.delete('/:id', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const [result] = await db.execute('DELETE FROM products WHERE id=?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Product not found.' });
    res.json({ message: 'Product deleted.' });
  } catch (err) { next(err); }
});
export default router;
