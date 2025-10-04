const express = require('express');
const databaseController = require('../controllers/database.controller');

const router = express.Router();

router.get('/setup', databaseController.setupDatabase);
router.get('/products', databaseController.getAllProducts);
router.get('/products/price', databaseController.getProductsByPrice);
router.get('/users/fields', databaseController.getUsersFields);
router.get('/orders/ordered', databaseController.getOrdersOrdered);
router.get('/products/filter', databaseController.getProductsByMultipleConditions);
router.get('/posts/search', databaseController.searchPostsByTitle);
router.get('/products/paginated', databaseController.getProductsPaginated);
router.get('/products/user/:userId', databaseController.getProductsByUserId);

module.exports = router;
