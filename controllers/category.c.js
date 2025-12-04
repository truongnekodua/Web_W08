import categoryM from "../models/category.m.js";
import productM from "../models/product.m.js";

export default {
  getAllProductsOfCategory : async (req, res) => {
    const category = req.params.category;
    const categories = await categoryM.all();
    categories.find(c => c.name === category).current = true;
    const products = await productM.allofCategory(category);
    res.render("product/products", { products, categories, category });
  },
  getCategories: async (req, res) => {
    const categories = await categoryM.all();
    res.render("cat", { categories });
  },
  postCategory: async (req, res) => {
    const newCategory = {
      title : req.body.title,
    }
    await categoryM.create(newCategory);
    res.redirect("/categories");
  },
  putCategory: async (req, res) => {
    const catId = Number(req.body.id);
    const updatedCategory = {
      title: req.body.title,
    };
    await categoryM.update(catId, updatedCategory);
    res.redirect("/categories");
  },
  deleteCategory: async (req, res) => {
    const catId = Number(req.body.id);
    await categoryM.delete(catId);
    res.redirect("/categories");
  },
  getSelectCategory: async (req, res) => {
    const catId = Number(req.params.id);
    const categories = await categoryM.all();
    const SelectedCategory = categories.find(c => c.id === catId);
    SelectedCategory.current = true;
    res.render("cat", { category: SelectedCategory });
  }
};