import express from "express";
import productsRouter from "./routes/products.routes.js";
import { errorHandler } from "./middlewares/error.js";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: "http://localhost:3000",
  }),
);

app.use(express.json());

app.use("/api/products", productsRouter);

app.use(errorHandler);

export default app;
