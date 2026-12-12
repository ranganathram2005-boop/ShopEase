import { Router } from 'express';
import db from '../config/db.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();
router.post('/', requireAuth, async (req, res, next) => {
  const connection = await db.getConnection();
  try {
    const { items, address } = req.body;
    if (!Array.isArray(items) || !items.length || !address?.trim())
      return res.status(400).json({ message: 'Cart items and delivery address are required.' });
    await connection.beginTransaction();
    let total = 0;
    const checkedItems = [];
    for (const item of items) {
      const qty = Math.floor(Number(item.quantity));
      if (!Number.isInteger(Number(item.productId)) || qty < 1 || qty > 99)
        throw Object.assign(new Error('Invalid cart item.'), { status: 400 });
      const [rows] = await connection.execute('SELECT id,name,price,stock FROM products WHERE id=? FOR UPDATE', [item.productId]);
      const product = rows[0];
      if (!product) throw Object.assign(new Error('A product is no longer available.'), { status: 400 });
      if (product.stock < qty) throw Object.assign(new Error(`Insufficient stock for ${product.name}.`), { status: 400 });
      total += product.price * qty;
      checkedItems.push({ ...product, quantity: qty });
    }
    const [orderResult] = await connection.execute(
      'INSERT INTO orders (user_id,total,address) VALUES (?,?,?)',
      [req.user.id, total, address.trim()]
    );
    for (const item of checkedItems) {
      await connection.execute(
        'INSERT INTO order_items (order_id,product_id,product_name,quantity,unit_price) VALUES (?,?,?,?,?)',
        [orderResult.insertId, item.id, item.name, item.quantity, item.price]
      );
      await connection.execute('UPDATE products SET stock=stock-? WHERE id=?', [item.quantity, item.id]);
    }
    await connection.commit();
    res.status(201).json({ orderId: orderResult.insertId, total, message: 'Order placed successfully.' });
  } catch (err) {
    await connection.rollback();
    next(err);
  } finally { connection.release(); }
});
router.get('/my', requireAuth, async (req, res, next) => {
  try {
    const [orders] = await db.execute('SELECT * FROM orders WHERE user_id=? ORDER BY created_at DESC', [req.user.id]);
    for (const order of orders) {
      const [items] = await db.execute('SELECT product_name,quantity,unit_price FROM order_items WHERE order_id=?', [order.id]);
      order.items = items;
    }
    res.json({ orders });
  } catch (err) { next(err); }
});
router.get('/', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const [orders] = await db.execute(
      `SELECT o.*, u.name AS customer_name, u.email AS customer_email
       FROM orders o JOIN users u ON u.id=o.user_id ORDER BY o.created_at DESC`
    );
    res.json({ orders });
  } catch (err) { next(err); }
});
export default router;
