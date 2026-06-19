import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";
import productRoutes from "./routes/product.route.js";
import dotenv from "dotenv";

dotenv.config({ path: "./src/.env" });

// console.log(process.env.MONGO_URI);
const app = express();
connectDB();
const PORT = process.env.PORT;

app.use(cors());

app.use(express.json());


app.use("/api", productRoutes);


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});