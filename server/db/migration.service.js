const fs = require('fs');
const path = require('path');
const supabaseCli = require('../services/supabase.service');

const runMigrations = async () => {
	try {
		const migrationsDir = path.join(__dirname, 'migrations');
		const migrationFiles = fs
			.readdirSync(migrationsDir)
			.filter((file) => file.endsWith('.sql'))
			.sort();

		console.log('Running database migrations...');

		for (const file of migrationFiles) {
			const filePath = path.join(migrationsDir, file);
			const sql = fs.readFileSync(filePath, 'utf8');

			console.log(`Running migration: ${file}`);

			const { data, error } = await supabaseCli.rpc('exec_sql', { sql_query: sql });

			if (error) {
				console.error(`Error running migration ${file}:`, error);
				throw error;
			}

			console.log(`Migration ${file} completed successfully`);
		}

		console.log('All migrations completed successfully');
		return { success: true };
	} catch (error) {
		console.error('Migration error:', error);
		return { success: false, error: error.message };
	}
};

const createTables = async () => {
	try {
		const createUsersSQL = `
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(100) UNIQUE NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
    `;

		const createProductsSQL = `
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        price DECIMAL(10,2) NOT NULL,
        category VARCHAR(100) NOT NULL,
        user_id INTEGER REFERENCES users(id),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
    `;

		const createOrdersSQL = `
      CREATE TABLE IF NOT EXISTS orders (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id),
        total DECIMAL(10,2) NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
    `;

		const createPostsSQL = `
      CREATE TABLE IF NOT EXISTS posts (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        content TEXT,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
    `;

		const { error: usersError } = await supabaseCli.rpc('exec_sql', { sql_query: createUsersSQL });
		if (usersError) throw usersError;

		const { error: productsError } = await supabaseCli.rpc('exec_sql', { sql_query: createProductsSQL });
		if (productsError) throw productsError;

		const { error: ordersError } = await supabaseCli.rpc('exec_sql', { sql_query: createOrdersSQL });
		if (ordersError) throw ordersError;

		const { error: postsError } = await supabaseCli.rpc('exec_sql', { sql_query: createPostsSQL });
		if (postsError) throw postsError;

		console.log('All tables created successfully');
		return { success: true };
	} catch (error) {
		console.error('Error creating tables:', error);
		return { success: false, error: error.message };
	}
};

module.exports = {
	runMigrations,
	createTables,
};
