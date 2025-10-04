const supabaseCli = require('../services/supabase.service');
const migrationService = require('./migration.service');

const createProductsTable = async () => {
	const result = await migrationService.createTables();
	if (!result.success) {
		console.error('Error creating tables:', result.error);
		return result.error;
	}
	return result;
};

const getAllProducts = async () => {
	const { data, error } = await supabaseCli.from('products').select('*');
	if (error) {
		console.error('Error getting all products:', error);
		return error;
	}
	return data;
};

const getProductsByPrice = async (maxPrice) => {
	const { data, error } = await supabaseCli.from('products').select('*').lt('price', maxPrice);

	if (error) {
		console.error('Error filtering products by price:', error);
		return error;
	}
	return data;
};

const createUsersTable = async () => {
	const result = await migrationService.createTables();
	if (!result.success) {
		console.error('Error creating tables:', result.error);
		return result.error;
	}
	return result;
};

const getUsersFields = async (fields) => {
	const { data, error } = await supabaseCli.from('users').select(fields.join(', '));

	if (error) {
		console.error('Error getting user fields:', error);
		return error;
	}
	return data;
};

const createOrdersTable = async () => {
	const result = await migrationService.createTables();
	if (!result.success) {
		console.error('Error creating tables:', result.error);
		return result.error;
	}
	return result;
};

const getOrdersOrdered = async () => {
	const { data, error } = await supabaseCli.from('orders').select('*').order('created_at', { ascending: false });

	if (error) {
		console.error('Error getting ordered orders:', error);
		return error;
	}
	return data;
};

const getProductsByMultipleConditions = async (minPrice, category) => {
	const { data, error } = await supabaseCli.from('products').select('*').gt('price', minPrice).eq('category', category);

	if (error) {
		console.error('Error filtering products by multiple conditions:', error);
		return error;
	}
	return data;
};

const createPostsTable = async () => {
	const result = await migrationService.createTables();
	if (!result.success) {
		console.error('Error creating tables:', result.error);
		return result.error;
	}
	return result;
};

const searchPostsByTitle = async (searchTerm) => {
	const { data, error } = await supabaseCli.from('posts').select('*').ilike('title', `%${searchTerm}%`);

	if (error) {
		console.error('Error searching posts by title:', error);
		return error;
	}
	return data;
};

const getProductsPaginated = async (limit, offset = 0) => {
	const { data, error } = await supabaseCli
		.from('products')
		.select('*')
		.range(offset, offset + limit - 1);

	if (error) {
		console.error('Error getting paginated products:', error);
		return error;
	}
	return data;
};

const getProductsByUserId = async (userId) => {
	const { data, error } = await supabaseCli.from('products').select('*').eq('user_id', userId);

	if (error) {
		console.error('Error getting products by user ID:', error);
		return error;
	}
	return data;
};

const addSampleProducts = async () => {
	const sampleProducts = [
		{ name: 'Laptop', price: 25, category: 'Electronics', user_id: 1 },
		{ name: 'Phone', price: 45, category: 'Electronics', user_id: 1 },
		{ name: 'Book', price: 15, category: 'Books', user_id: 2 },
		{ name: 'Tablet', price: 35, category: 'Electronics', user_id: 2 },
		{ name: 'Headphones', price: 60, category: 'Electronics', user_id: 1 },
		{ name: 'Notebook', price: 5, category: 'Stationery', user_id: 3 },
		{ name: 'Monitor', price: 80, category: 'Electronics', user_id: 1 },
		{ name: 'Keyboard', price: 30, category: 'Electronics', user_id: 2 },
		{ name: 'Mouse', price: 20, category: 'Electronics', user_id: 3 },
		{ name: 'Charger', price: 25, category: 'Electronics', user_id: 1 },
		{ name: 'Cable', price: 10, category: 'Electronics', user_id: 2 },
		{ name: 'Case', price: 15, category: 'Accessories', user_id: 3 },
		{ name: 'Speaker', price: 40, category: 'Electronics', user_id: 1 },
		{ name: 'Camera', price: 90, category: 'Electronics', user_id: 2 },
		{ name: 'Tripod', price: 35, category: 'Accessories', user_id: 3 },
		{ name: 'Memory Card', price: 20, category: 'Electronics', user_id: 1 },
		{ name: 'USB Drive', price: 12, category: 'Electronics', user_id: 2 },
		{ name: 'Webcam', price: 50, category: 'Electronics', user_id: 3 },
		{ name: 'Microphone', price: 45, category: 'Electronics', user_id: 1 },
		{ name: 'Stand', price: 25, category: 'Accessories', user_id: 2 },
		{ name: 'Light', price: 30, category: 'Electronics', user_id: 3 },
		{ name: 'Filter', price: 15, category: 'Accessories', user_id: 1 },
		{ name: 'Battery', price: 18, category: 'Electronics', user_id: 2 },
		{ name: 'Adapter', price: 22, category: 'Electronics', user_id: 3 },
	];

	const { data, error } = await supabaseCli.from('products').insert(sampleProducts).select();

	if (error) {
		console.error('Error adding sample products:', error);
		return error;
	}
	return data;
};

const addSampleUsers = async () => {
	const sampleUsers = [
		{ username: 'johndoe', email: 'john@example.com' },
		{ username: 'janedoe', email: 'jane@example.com' },
		{ username: 'bobsmith', email: 'bob@example.com' },
	];

	const { data, error } = await supabaseCli.from('users').insert(sampleUsers).select();

	if (error) {
		console.error('Error adding sample users:', error);
		return error;
	}
	return data;
};

const addSampleOrders = async () => {
	const sampleOrders = [
		{ user_id: 1, total: 150.5 },
		{ user_id: 2, total: 75.25 },
		{ user_id: 1, total: 200.0 },
		{ user_id: 3, total: 45.75 },
		{ user_id: 2, total: 120.3 },
	];

	const { data, error } = await supabaseCli.from('orders').insert(sampleOrders).select();

	if (error) {
		console.error('Error adding sample orders:', error);
		return error;
	}
	return data;
};

const addSamplePosts = async () => {
	const samplePosts = [
		{ title: 'JavaScript Tutorial for Beginners', content: 'Learn JavaScript from scratch' },
		{ title: 'React Guide', content: 'Complete guide to React development' },
		{ title: 'Database Design Tutorial', content: 'How to design efficient databases' },
		{ title: 'Node.js Tutorial', content: 'Building server applications with Node.js' },
		{ title: 'CSS Styling Guide', content: 'Modern CSS techniques and best practices' },
	];

	const { data, error } = await supabaseCli.from('posts').insert(samplePosts).select();

	if (error) {
		console.error('Error adding sample posts:', error);
		return error;
	}
	return data;
};

module.exports = {
	createProductsTable,
	createUsersTable,
	createOrdersTable,
	createPostsTable,
	getAllProducts,
	getProductsByPrice,
	getUsersFields,
	getOrdersOrdered,
	getProductsByMultipleConditions,
	searchPostsByTitle,
	getProductsPaginated,
	getProductsByUserId,
	addSampleProducts,
	addSampleUsers,
	addSampleOrders,
	addSamplePosts,
};
