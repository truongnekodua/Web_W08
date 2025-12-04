import express from 'express';
import { getAllProducts, getProductById } from '../controllers/product.c.js';

// Create a router
const router = express.Router();

// Route to get all products
router.get('/', getAllProducts);

// Route to get a single product by ID
router.get('/:id', getProductById);

export default router;