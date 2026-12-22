import * as productService from "../services/products.service.js";

function isValidId(id) {
    return Number.isInteger(id) && id > 0 && id <= 2147483647;
}

// GET ALL
export async function getProducts(req, res, next) {
    try {
        const products = await productService.getProducts();

        res.status(200).json(products);
    } catch (error) {
        next(error);
    }
}

// GET BY ID
export async function getProductById(req, res, next) {
    try {
        const id = Number(req.params.id);

        if (!isValidId(id)) {
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }

        const product = await productService.getProductById(id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(product);
    } catch (error) {
        next(error);
    }
}

// ADD
export async function addProduct(req, res, next) {
    try {
        const product = await productService.addProduct(req.body);

        res.status(201).json(product);
    } catch (error) {
        next(error);
    }
}

// EDIT
export async function editProduct(req, res, next) {
    try {
        const id = Number(req.params.id);

        if (!isValidId(id)) {
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }

        const product = await productService.editProduct(
            id,
            req.body
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(product);
    } catch (error) {
        next(error);
    }
}

// DELETE
export async function deleteProduct(req, res, next) {
    try {
        const id = Number(req.params.id);

        if (!isValidId(id)) {
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }

        const product = await productService.deleteProduct(id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully",
            product
        });
    } catch (error) {
        next(error);
    }
}