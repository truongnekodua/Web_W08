import { 
  getAllProductsAndCategories, 
  getPaginatedProductsAndCategories, // Thêm
  getAjaxPage, // Thêm
  postAjaxPage // Thêm
} from "../controllers/home.c.js";
// Route for home page
import express from 'express';
const router = express.Router();

router.get('/', getAllProductsAndCategories);

// TUẦN 7: Routes cho AJAX - Phải đặt trước route '/:page' [cite: 1062]
router.get('/ajax', getAjaxPage);
router.post('/ajax', postAjaxPage);

// TUẦN 7: Route cho Server-side paging
router.get('/:page', getPaginatedProductsAndCategories);

export default router;