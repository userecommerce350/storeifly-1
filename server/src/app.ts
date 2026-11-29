import express, { Request, Response } from "express";
import cors from "cors";

import categoryRouter from "../routes/categoryRoutes.js";
import uploadRouter from "../routes/uploadRoutes.js";
import storeRouter from "../routes/sttoreRoutes.js";
import productRouter from "../routes/productRoutes.js";
import orderRouter from "../routes/orderRoutes.js";
import analyticsRouter from "../routes/analyticsRoutes.js";

const app = express();

const allowedOrigins = [
    "https://storeifly-pus7.vercel.app",
    "http://localhost:5173",
];

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
}));

app.use(express.json({ limit: "15mb" }));
app.use(express.urlencoded({ extended: true, limit: "15mb" }));

app.get("/", (req: Request, res: Response) => {
    res.send("Storeifly API is running!");
});

app.use("/api/categories", categoryRouter);
app.use("/api/upload", uploadRouter);
app.use("/api/stores", storeRouter);
app.use("/api/products", productRouter);
app.use("/api/orders", orderRouter);
app.use("/api/analytics", analyticsRouter);

export default app;