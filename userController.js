const { sendResponse, sendErrorResponse } = require("../utils/response");

let users = [
  { id: 1, name: "Divya" },
  { id: 2, name: "John" }
];

const getAllUsers = (req, res) => {
  try {
    sendResponse(res, 200, "Fetching all users", users);
  } catch (err) {
    sendErrorResponse(res, 500, "Error fetching users");
  }
};

const getUserById = (req, res) => {
  try {
    const { id } = req.params;
    const user = users.find(u => u.id == id);
    if (!user) {
      return sendErrorResponse(res, 404, `User with ID ${id} not found`);
    }
    sendResponse(res, 200, `Fetching user with ID: ${id}`, user);
  } catch (err) {
    sendErrorResponse(res, 500, "Error fetching user");
  }
};

const addUser = (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return sendErrorResponse(res, 400, "Name is required");
    }
    const newUser = { id: users.length + 1, name };
    users.push(newUser);
    sendResponse(res, 201, "Adding a new user", newUser);
  } catch (err) {
    sendErrorResponse(res, 500, "Error adding user");
  }
};

module.exports = { getAllUsers, getUserById, addUser };