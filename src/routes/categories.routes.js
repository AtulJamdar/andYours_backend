// categories.routes.js
// URLs under /api/categories (the prefix is added in app.js).
import express from 'express';
import { getCategories } from '../controllers/categories.controller.js';

const router = express.Router();

router.get('/', getCategories);

export default router;
