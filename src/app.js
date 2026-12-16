import express from "express";
import cors from "cors";

import notesRouter from "./routes/notes.routes.js";

import { logger } from "./middlewares/logger.js";
import { notFound } from "./middlewares/notFound.js";
import { errorHandler } from "./middlewares/error.js";

const app = express();

// MIDDLEWARES

app.use(logger);
app.use(cors());
app.use(express.json());

// ROUTES

app.use("/notes", notesRouter);

// NOT FOUND

app.use(notFound);

// ERROR HANDLER

app.use(errorHandler);

export default app;