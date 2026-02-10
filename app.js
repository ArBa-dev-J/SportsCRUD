import express from "express";
import sportRoutes from "./routes/sportRoute.js";

const app = express();

app.use(express.json());

app.use("/api/v1/sports", sportRoutes);

export default app;