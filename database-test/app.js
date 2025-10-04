const API_BASE = 'http://localhost:5050/api/database';

async function apiCall(endpoint, options = {}) {
	try {
		const response = await fetch(`${API_BASE}${endpoint}`, {
			headers: {
				'Content-Type': 'application/json',
				...options.headers,
			},
			...options,
		});

		const data = await response.json();
		return { success: response.ok, data };
	} catch (error) {
		return { success: false, error: error.message };
	}
}

function displayResult(elementId, result, isSuccess = true) {
	const element = document.getElementById(elementId);
	if (!element) return;

	element.className = `result ${isSuccess ? 'success' : 'error'}`;

	if (result.success) {
		element.textContent = JSON.stringify(result.data, null, 2);
	} else {
		element.textContent = `Error: ${result.error || result.data?.message || 'Unknown error'}`;
	}
}

async function setupDatabase() {
	const setupBtn = document.getElementById('setupBtn');
	const originalText = setupBtn.textContent;

	setupBtn.innerHTML = '<span class="loading"></span>Configurando...';
	setupBtn.disabled = true;

	const result = await apiCall('/setup');
	displayResult('setupResult', result);

	setupBtn.textContent = originalText;
	setupBtn.disabled = false;
}

async function testTask1() {
	const result = await apiCall('/products');
	displayResult('task1Result', result);
}

async function testTask2() {
	const maxPrice = document.getElementById('maxPrice').value;
	const result = await apiCall(`/products/price?maxPrice=${maxPrice}`);
	displayResult('task2Result', result);
}

async function testTask3() {
	const result = await apiCall('/users/fields?fields=username,email');
	displayResult('task3Result', result);
}

async function testTask4() {
	const result = await apiCall('/orders/ordered');
	displayResult('task4Result', result);
}

async function testTask6() {
	const minPrice = document.getElementById('minPrice').value;
	const category = document.getElementById('category').value;
	const result = await apiCall(`/products/filter?minPrice=${minPrice}&category=${category}`);
	displayResult('task6Result', result);
}

async function testTask7() {
	const searchTerm = document.getElementById('searchTerm').value;
	const result = await apiCall(`/posts/search?searchTerm=${searchTerm}`);
	displayResult('task7Result', result);
}

async function testTask8(offset) {
	const result = await apiCall(`/products/paginated?limit=10&offset=${offset}`);
	displayResult('task8Result', result);
}

async function testTask9() {
	const userId = document.getElementById('userId').value;
	const result = await apiCall(`/products/user/${userId}`);
	displayResult('task9Result', result);
}

async function runAllTasks() {
	const allTasksBtn = document.querySelector('.all-tasks .btn');
	const originalText = allTasksBtn.textContent;

	allTasksBtn.innerHTML = '<span class="loading"></span>Ejecutando todas las tareas...';
	allTasksBtn.disabled = true;

	const results = [];

	results.push({ task: 'Setup', result: await apiCall('/setup') });
	results.push({ task: 'Task 1 - All Products', result: await apiCall('/products') });
	results.push({ task: 'Task 2 - Filter by Price', result: await apiCall('/products/price?maxPrice=50') });
	results.push({ task: 'Task 3 - User Fields', result: await apiCall('/users/fields?fields=username,email') });
	results.push({ task: 'Task 4 - Orders Ordered', result: await apiCall('/orders/ordered') });
	results.push({
		task: 'Task 6 - Multiple Conditions',
		result: await apiCall('/products/filter?minPrice=30&category=Electronics'),
	});
	results.push({ task: 'Task 7 - Search Posts', result: await apiCall('/posts/search?searchTerm=tutorial') });
	results.push({ task: 'Task 8 - Pagination', result: await apiCall('/products/paginated?limit=10&offset=0') });
	results.push({ task: 'Task 9 - Products by User', result: await apiCall('/products/user/1') });

	const summary = results.map((r) => `${r.task}: ${r.result.success ? '✅ Success' : '❌ Error'}`).join('\n');

	const element = document.getElementById('allTasksResult');
	element.className = 'result success';
	element.textContent = `Todas las tareas completadas:\n\n${summary}`;

	allTasksBtn.textContent = originalText;
	allTasksBtn.disabled = false;
}

document.addEventListener('DOMContentLoaded', function () {
	document.getElementById('setupBtn').addEventListener('click', setupDatabase);

	console.log('Database Tasks Test Interface loaded');
	console.log('Available endpoints:');
	console.log('- GET /api/database/setup');
	console.log('- GET /api/database/products');
	console.log('- GET /api/database/products/price?maxPrice=50');
	console.log('- GET /api/database/users/fields?fields=username,email');
	console.log('- GET /api/database/orders/ordered');
	console.log('- GET /api/database/products/filter?minPrice=30&category=Electronics');
	console.log('- GET /api/database/posts/search?searchTerm=tutorial');
	console.log('- GET /api/database/products/paginated?limit=10&offset=0');
	console.log('- GET /api/database/products/user/1');
});
