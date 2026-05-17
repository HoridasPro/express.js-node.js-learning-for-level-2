import type { Request, Response } from "express";
import { productService } from "./user_service";

// Create products
const createProduct = async (req: Request, res: Response) => {
  try {
    const result = await productService.createProductIntoDB(req.body);
    if (result.rowCount === 0) {
      res.status(500).json({
        success: false,
        message: "Product does not created succsessfully",
        data: {},
      });
    }
    res.status(200).json({
      success: true,
      message: "Created product succsessfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(200).json({
      success: false,
      message: error.message,
      error: error,
    });
  }
};
// Get all products
const getAllProducts = async (req: Request, res: Response) => {
  try {
    const result = await productService.getAllProductsFromDB();
    if (result.rowCount === 0) {
      res.status(500).json({
        success: false,
        message: "Products not found",
        data: {},
      });
    }
    res.status(200).json({
      success: true,
      message: "Get all products successfully",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      data: {},
    });
  }
};

// Get single product
const getSingleProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await productService.getSingleProductFromDB(id as string);
    if (result.rowCount === 0) {
      res.status(500).json({
        success: false,
        message: "Products not found",
        error: {},
      });
    }
    res.status(200).json({
      success: true,
      message: "All get products successfully",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      error: error,
    });
  }
};

// Update product
const udpateProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await productService.updateProductFromDB(
      req.body,
      id as string,
    );
    console.log(result);
    if (result.rowCount === 0) {
      res.status(500).json({
        success: false,
        message: "Product not update",
        error: {},
      });
    }
    res.status(200).json({
      success: true,
      message: "Product update successfully",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      error: error,
    });
  }
};

// Delete product
const deleteProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await productService.deleteProductFromDB(id as string);

    if (result.rowCount === 0) {
      res.status(500).json({
        success: false,
        message: "Product not found",
        error: {},
      });
    }
    res.status(200).json({
      success: true,
      message: "Products deleted successfully",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      error: error,
    });
  }
};

export const userController = {
  createProduct,
  getAllProducts,
  getSingleProduct,
  udpateProduct,
  deleteProduct
};
