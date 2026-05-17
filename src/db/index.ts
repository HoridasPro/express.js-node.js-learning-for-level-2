import { Pool } from "pg";
import config from "../config/env";
export const pool = new Pool({
  connectionString: config.connection_string,
});
export const createTable = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS products(
      id SERIAL PRIMARY KEY,
      productsName VARCHAR(30),
      price INT,
      ratings INT,
      location VARCHAR(30),
      description VARCHAR(200),
      is_active BOOLEAN DEFAULT true,
      create_at TIMESTAMP DEFAULT NOW(),
      update_at TIMESTAMP  DEFAULT NOW()
      )
      `);
    console.log("The table is created successfully");
  } catch (error) {
    console.log(error);
  }
};
