import { Router } from "express";
import { userController } from "./user_controller";

const router = Router();

// Create root route
router.post("/", userController.createProduct);

// Get all products
router.get("/", userController.getAllProducts);

// Get single product
router.get("/:id", userController.getSingleProduct);

// Update product
router.put("/:id", userController.udpateProduct);

// Product delete
router.delete("/:id", userController.deleteProduct);

export const userRouter = router;
