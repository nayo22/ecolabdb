const databaseService = require('../db/database.service');

const getAllProducts = async (req, res) => {
	try {
		const products = await databaseService.getAllProducts();
		res.json({
			success: true,
			message: 'All products retrieved successfully',
			data: products,
		});
	} catch (error) {
		res.status(500).json({
			success: false,
			message: 'Error retrieving products',
			error: error.message,
		});
	}
};

const getProductsByPrice = async (req, res) => {
	try {
		const { maxPrice = 50 } = req.query;
		const products = await databaseService.getProductsByPrice(parseInt(maxPrice));
		res.json({
			success: true,
			message: `Products with price less than ${maxPrice}`,
			data: products,
		});
	} catch (error) {
		res.status(500).json({
			success: false,
			message: 'Error filtering products by price',
			error: error.message,
		});
	}
};

const getUsersFields = async (req, res) => {
	try {
		const { fields = ['username', 'email'] } = req.query;
		const fieldArray = Array.isArray(fields) ? fields : fields.split(',');
		const users = await databaseService.getUsersFields(fieldArray);
		res.json({
			success: true,
			message: 'User fields retrieved successfully',
			data: users,
		});
	} catch (error) {
		res.status(500).json({
			success: false,
			message: 'Error retrieving user fields',
			error: error.message,
		});
	}
};

const getOrdersOrdered = async (req, res) => {
	try {
		const orders = await databaseService.getOrdersOrdered();
		res.json({
			success: true,
			message: 'Orders retrieved and ordered by created_at desc',
			data: orders,
		});
	} catch (error) {
		res.status(500).json({
			success: false,
			message: 'Error retrieving ordered orders',
			error: error.message,
		});
	}
};

const getProductsByMultipleConditions = async (req, res) => {
	try {
		const { minPrice = 30, category = 'Electronics' } = req.query;
		const products = await databaseService.getProductsByMultipleConditions(parseInt(minPrice), category);
		res.json({
			success: true,
			message: `Products with price > ${minPrice} AND category = ${category}`,
			data: products,
		});
	} catch (error) {
		res.status(500).json({
			success: false,
			message: 'Error filtering products by multiple conditions',
			error: error.message,
		});
	}
};

const searchPostsByTitle = async (req, res) => {
	try {
		const { searchTerm = 'tutorial' } = req.query;
		const posts = await databaseService.searchPostsByTitle(searchTerm);
		res.json({
			success: true,
			message: `Posts with title containing "${searchTerm}"`,
			data: posts,
		});
	} catch (error) {
		res.status(500).json({
			success: false,
			message: 'Error searching posts by title',
			error: error.message,
		});
	}
};

const getProductsPaginated = async (req, res) => {
	try {
		const { limit = 10, offset = 0 } = req.query;
		const products = await databaseService.getProductsPaginated(parseInt(limit), parseInt(offset));
		res.json({
			success: true,
			message: `Products page ${Math.floor(offset / limit) + 1} (${limit} items per page)`,
			data: products,
			pagination: {
				limit: parseInt(limit),
				offset: parseInt(offset),
				page: Math.floor(offset / limit) + 1,
			},
		});
	} catch (error) {
		res.status(500).json({
			success: false,
			message: 'Error retrieving paginated products',
			error: error.message,
		});
	}
};

const getProductsByUserId = async (req, res) => {
	try {
		const { userId } = req.params;
		const products = await databaseService.getProductsByUserId(parseInt(userId));
		res.json({
			success: true,
			message: `Products for user ${userId}`,
			data: products,
		});
	} catch (error) {
		res.status(500).json({
			success: false,
			message: 'Error retrieving products by user ID',
			error: error.message,
		});
	}
};

const setupDatabase = async (req, res) => {
	try {
		await databaseService.createProductsTable();
		await databaseService.createUsersTable();
		await databaseService.createOrdersTable();
		await databaseService.createPostsTable();

		await databaseService.addSampleProducts();
		await databaseService.addSampleUsers();
		await databaseService.addSampleOrders();
		await databaseService.addSamplePosts();

		res.json({
			success: true,
			message: 'Database setup completed successfully with sample data',
		});
	} catch (error) {
		res.status(500).json({
			success: false,
			message: 'Error setting up database',
			error: error.message,
		});
	}
};

module.exports = {
	getAllProducts,
	getProductsByPrice,
	getUsersFields,
	getOrdersOrdered,
	getProductsByMultipleConditions,
	searchPostsByTitle,
	getProductsPaginated,
	getProductsByUserId,
	setupDatabase,
};
