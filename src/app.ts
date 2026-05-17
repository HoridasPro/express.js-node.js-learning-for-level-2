import express, { type Request, type Response } from "express";
import { userRouter } from "./modules/user/user_route";
import config from "./config/env";
export const app = express();
export const port = config.port;

// middle ware
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "The root route is successfully",
    status: 200,
  });
});

// for the product post
app.use("/api/products", userRouter);

// Get all products
app.use("/api/products", userRouter);

// get the single product
app.use("/api/products/:id", userRouter);

// Update product
app.use("/api/products/:id", userRouter);

// Product delete
app.use("/api/products/:id", userRouter);
