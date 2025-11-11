import { Router } from 'express';
import TrendsController from '../controllers/trendsController';
import ProductsController from '../controllers/productsController';

const router = Router();
const trendsController = new TrendsController();
const productsController = new ProductsController();

// API routes for trends
router.get('/trends', trendsController.getTrends.bind(trendsController));
router.get('/trends/:id', trendsController.getTrendById.bind(trendsController));

// API routes for products
router.get('/products', productsController.getProducts.bind(productsController));
router.get('/products/:id', productsController.getProductById.bind(productsController));

export default router;