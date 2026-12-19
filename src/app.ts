import express from "express";
import cors from "cors";
import snippetsRoutes from "./modules/snippets/snippets.routes";
import { errorHandler } from "./middlewares/error-handler";

export const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL}));
app.use(express.json());

app.get("/api/health", (_req, res) => {
    res.json({ ok: true});
});

app.use("/api/snippets", snippetsRoutes);

app.use(errorHandler);