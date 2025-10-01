const { sendResponse, sendErrorResponse } = require("../utils/response");

let carts = {}; // { userId: [productIds] }

const getCartForUser = (req, res) => {
  try {
    const { userId } = req.params;
    const cart = carts[userId] || [];
    sendResponse(res, 200, `Fetching cart for user with ID: ${userId}`, cart);
  } catch (err) {
    sendErrorResponse(res, 500, "Error fetching cart");
  }
};

const addProductToCart = (req, res) => {
  try {
    const { userId } = req.params;
    const { productId } = req.body;

    if (!productId) {
      return sendErrorResponse(res, 400, "Product ID is required");
    }

    if (!carts[userId]) {
      carts[userId] = [];
    }
    carts[userId].push(productId);

    sendResponse(res, 201, `Adding product to cart for user with ID: ${userId}`, carts[userId]);
  } catch (err) {
    sendErrorResponse(res, 500, "Error adding product to cart");
  }
};

module.exports = { getCartForUser, addProductToCart };