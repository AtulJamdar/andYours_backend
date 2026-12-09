// categories.controller.js
// GET /api/categories -> every switched-ON category, in display order.
// Errors go to the error handler in app.js (Express 5 does this by itself).
import pool from '../../db.js';

const GET_ACTIVE_CATEGORIES_SQL = `
  SELECT id, parent_id, name, slug, description, image_url, display_order
  FROM categories
  WHERE is_active
  ORDER BY display_order, name
`;

export const getCategories = async (req, res) => {
    const { rows } = await pool.query(GET_ACTIVE_CATEGORIES_SQL);
    res.json({ categories: rows });
};
