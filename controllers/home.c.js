import categoryM from "../models/category.m.js";
import productM from "../models/product.m.js";

const pageSize = 3; // Thêm theo HDTH Tuần 7 [cite: 1026]

export const getAllProductsAndCategories = async (req, res) => {
  const products = await productM.all();
  const categories = await categoryM.all();
  res.render("product/products", { products, categories });
};

// MÃ MỚI TỪ TUẦN 7 (Server-side paging)
export const getPaginatedProductsAndCategories = async (req, res) => {
  const { page } = req.params;
  const { products, total, safePage, safePageSize } = await productM.allWithPagination(page, pageSize);
  const totalPages = Math.ceil(total / safePageSize);
  const categories = await categoryM.all();
  res.render("product/productsWithPaging", {
    products, categories, totalPages,
    page: safePage,
    enablePrev: safePage > 1 && totalPages > 1,
    enableNext: safePage < totalPages && totalPages > 1
  });
};

// MÃ MỚI TỪ TUẦN 7 (AJAX paging - Render trang)
export const getAjaxPage = async (req, res) => {
  const categories = await categoryM.all();
  res.render("product/productsAjaxPaging", { categories });
};

// MÃ MỚI TỪ TUẦN 7 (AJAX paging - Trả về JSON)
export const postAjaxPage = async (req, res) => {
  const { page, pageSize } = req.body;
  const { products, total, safePage, safePageSize } = await productM.allWithPagination(page, pageSize || 3); // Dùng pageSize từ body hoặc 3
  const totalPages = Math.ceil(total / safePageSize);
  res.json({ products, totalPages, page: safePage });
};