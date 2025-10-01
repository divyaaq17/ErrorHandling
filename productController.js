const { sendResponse, sendErrorResponse } = require("../utils/response");

let products = [
  { id: 1, name: "Laptop" },
  { id: 2, name: "Phone" }
];

const getAllProducts = (req, res) => {
  try {
    sendResponse(res, 200, "Fetching all products", products);
  } catch (err) {
    sendErrorResponse(res, 500, "Error fetching products");
  }
};

const getProductById = (req, res) => {
  try {
    const { id } = req.params;
    const product = products.find(p => p.id == id);
    if (!product) {
      return sendErrorResponse(res, 404, `Product with ID ${id} not found`);
    }
    sendResponse(res, 200, `Fetching product with ID: ${id}`, product);
  } catch (err) {
    sendErrorResponse(res, 500, "Error fetching product");
  }
};

const addProduct = (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return sendErrorResponse(res, 400, "Product name is required");
    }
    const newProduct = { id: products.length + 1, name };
    products.push(newProduct);
    sendResponse(res, 201, "Adding a new product", newProduct);
  } catch (err) {
    sendErrorResponse(res, 500, "Error adding product");
  }
};

module.exports = { getAllProducts, getProductById, addProduct };