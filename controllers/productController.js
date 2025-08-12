const { readData, writeData } = require("../models/productModel");

// GET all products
function getProducts(req, res) {
  const products = readData();
  res.json(products);
}

// GET single product by ID
function getProductById(req, res) {
  const products = readData();
  const product = products.find(p => p.id === parseInt(req.params.id));
  product ? res.json(product) : res.status(404).json({ message: "Product not found" });
}

// POST - Add new product
function addProduct(req, res) {
  const products = readData();
  const newProduct = { id: products.length ? products[products.length - 1].id + 1 : 1, ...req.body };
  products.push(newProduct);
  writeData(products);
  res.status(201).json(newProduct);
}

// PUT - Update product
function updateProduct(req, res) {
  let products = readData();
  const index = products.findIndex(p => p.id === parseInt(req.params.id));

  if (index !== -1) {
    products[index] = { ...products[index], ...req.body };
    writeData(products);
    res.json(products[index]);
  } else {
    res.status(404).json({ message: "Product not found" });
  }
}

// DELETE - Remove product
function deleteProduct(req, res) {
  let products = readData();
  const updatedProducts = products.filter(p => p.id !== parseInt(req.params.id));

  if (products.length === updatedProducts.length) {
    return res.status(404).json({ message: "Product not found" });
  }

  writeData(updatedProducts);
  res.json({ message: "Product deleted" });
}

module.exports = { getProducts, getProductById, addProduct, updateProduct, deleteProduct };
