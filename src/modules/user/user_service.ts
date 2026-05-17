import { pool } from "../../db";
import type { Iuser } from "./user_interface";

// Create product
const createProductIntoDB = async (payload: Iuser) => {
  const { productsName, price, ratings, location, description } = payload;
  const result = await pool.query(
    `
    INSERT INTO products(
    productsName, price, ratings, location, description
    ) VALUES($1,$2,$3,$4,$5) RETURNING *
    `,
    [productsName, price, ratings, location, description],
  );
  return result;
};

// Get all products
const getAllProductsFromDB = async () => {
  const result = await pool.query(`
    SELECT * FROM products
    `);
  return result;
};

// Get single product
const getSingleProductFromDB = async (id: string) => {
  const result = await pool.query(
    `
    SELECT * FROM products WHERE id=$1
    `,
    [id],
  );
  return result;
};
// Update product
const updateProductFromDB = async (payload: Iuser, id: string) => {
  const { productsName, price, ratings, location, description } = payload;
  const result = await pool.query(
    `UPDATE products
    set
    productsName=COALESCE($1, productsName),
    price= COALESCE($2, price),
    ratings= COALESCE($3, ratings),
    location= COALESCE($4, location),
    description= COALESCE($5, description)
    WHERE id=$6
    RETURNING *
    `,
    [productsName, price, ratings, location, description, id],
  );
  return result;
};

// Delete product
const deleteProductFromDB = async (id: string) => {
  const result = await pool.query(
    `
    DELETE FROM products WHERE id=$1
    RETURNING *
    `,
    [id],
  );
  return result;
};

export const productService = {
  createProductIntoDB,
  getAllProductsFromDB,
  getSingleProductFromDB,
  updateProductFromDB,
  deleteProductFromDB,
};
