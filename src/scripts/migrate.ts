import pool from '../config/database.js';

const createTables = async () => {
  const client = await pool.connect();
  
  try {
    console.log('Starting database migration...');
    
    // Create users table
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        uuid VARCHAR(255) UNIQUE NOT NULL,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    
    console.log('Users table created successfully');
    
    // Insert sample data
    const checkData = await client.query('SELECT COUNT(*) FROM users');
    const userCount = parseInt(checkData.rows[0].count);
    
    if (userCount === 0) {
      await client.query(`
        INSERT INTO users (uuid, name, email) VALUES 
        ('550e8400-e29b-41d4-a716-446655440001', 'John Doe', 'john@example.com'),
        ('550e8400-e29b-41d4-a716-446655440002', 'Jane Smith', 'jane@example.com'),
        ('550e8400-e29b-41d4-a716-446655440003', 'Bob Johnson', 'bob@example.com');
      `);
      console.log('Sample data inserted successfully');
    } else {
      console.log('Sample data already exists, skipping insert');
    }
    
    console.log('Migration completed successfully!');
  } catch (error) {
    console.error('Migration failed:', error);
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
};

// Run migration
createTables().catch(console.error);