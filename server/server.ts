
import "dotenv/config";
import express, { Request, Response } from "express";
import cors from "cors";

import categoryRouter from "./routes/categoryRoutes.js";
import uploadRouter from "./routes/uploadRoutes.js";
import storeRouter from "./routes/sttoreRoutes.js";
import productRouter from "./routes/productRoutes.js";
import orderRouter from "./routes/orderRoutes.js";
import analyticsRouter from "./routes/analyticsRoutes.js";

const app = express();

// Allowed frontend origins
const allowedOrigins = [
    "https://storeifly-pus7.vercel.app",
    "http://localhost:5173",
];

const corsOptions: cors.CorsOptions = {
    origin: (origin, callback) => {
        // Allow requests without Origin (server-to-server)
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            console.error("Blocked by CORS:", origin);
            callback(new Error("Not allowed by CORS"));
        }
    },

    methods: [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE",
        "OPTIONS",
    ],

    allowedHeaders: [
        "Content-Type",
        "Authorization",
    ],

    credentials: true,
    optionsSuccessStatus: 204,
};

// CORS must run before routes and authentication
app.use(cors(corsOptions));

// Handle preflight requests
app.options(/.*/, cors(corsOptions));

// Body parsers
app.use(express.json({ limit: "15mb" }));
app.use(express.urlencoded({ extended: true, limit: "15mb" }));

const port = process.env.PORT || 3000;

app.get("/", (req: Request, res: Response) => {
    res.send("Server is Live!");
});

// API Routes
app.use("/api/categories", categoryRouter);
app.use("/api/upload", uploadRouter);
app.use("/api/stores", storeRouter);
app.use("/api/products", productRouter);
app.use("/api/orders", orderRouter);
app.use("/api/analytics", analyticsRouter);

// Start server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
