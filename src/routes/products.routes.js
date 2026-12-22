import { Router } from "express";

import {
    getProducts,
    getProductById,
    addProduct,
    editProduct,
    deleteProduct
} from "../controllers/products.controller.js";

const router = Router();

router.get("/", getProducts);
router.get("/:id", getProductById);
router.post("/", addProduct);
router.put("/:id", editProduct);
router.delete("/:id", deleteProduct);

export default router;