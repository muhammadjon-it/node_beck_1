import { pool } from "../config/db.js";

// GET ALL
export async function getProducts() {
    const result = await pool.query(
        "SELECT * FROM products ORDER BY id"
    );

    return result.rows;
}

// GET BY ID
export async function getProductById(id) {
    const result = await pool.query(
        "SELECT * FROM products WHERE id = $1",
        [id]
    );

    return result.rows[0];
}

// ADD
export async function addProduct(data) {
    const {
        name,
        price,
        stock = 0,
        description = null
    } = data;

    const result = await pool.query(
        `INSERT INTO products (name, price, stock, description)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [name, price, stock, description]
    );

    return result.rows[0];
}

// EDIT
export async function editProduct(id, data) {
    const { name, price, stock, description } = data;

    const result = await pool.query(
        `UPDATE products
         SET name = $1,
             price = $2,
             stock = $3,
             description = $4
         WHERE id = $5
         RETURNING *`,
        [name, price, stock, description, id]
    );

    return result.rows[0];
}

// DELETE
export async function deleteProduct(id) {
    const result = await pool.query(
        "DELETE FROM products WHERE id = $1 RETURNING *",
        [id]
    );

    return result.rows[0];
}